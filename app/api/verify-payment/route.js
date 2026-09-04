import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { plans } from '../../../lib/plans';
import { db } from '../../../lib/firebase';
import { doc, updateDoc, getDoc, setDoc } from 'firebase/firestore';

export async function POST(req) {
  try {
    const body = await req.json();
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature, 
      clientId, 
      planId 
    } = body;

    const secret = process.env.RAZORPAY_KEY_SECRET;

    // Verify signature
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const plan = plans.find(p => p.id === planId);
    if (!plan) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }

    // Update Firestore
    const clientRef = doc(db, 'clients', clientId);
    const clientSnap = await getDoc(clientRef);
    
    if (!clientSnap.exists()) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }
    
    const clientData = clientSnap.data();
    const ownerId = clientData.ownerId;
    
    // Check if user already has an active subscription to stack or extend
    const startDate = new Date();
    let expiryDate = new Date();
    
    if (ownerId) {
      try {
        const userSubSnap = await getDoc(doc(db, 'users', ownerId));
        if (userSubSnap.exists() && userSubSnap.data().subscription?.planExpiryDate) {
          const curExp = new Date(userSubSnap.data().subscription.planExpiryDate);
          if (curExp > startDate) {
            expiryDate = curExp;
          }
        }
      } catch (e) {
        console.warn("Could not check user doc expiry:", e);
      }
    }

    if (clientData.planStatus === 'active' && clientData.planExpiryDate) {
      const currentExpiry = new Date(clientData.planExpiryDate);
      if (currentExpiry > expiryDate) {
        expiryDate = currentExpiry;
      }
    }
    
    expiryDate.setDate(expiryDate.getDate() + (plan.durationDays || (plan.id === '6month' ? 180 : 30)));

    const subscriptionData = {
      planId: plan.id,
      planStatus: 'active',
      planStartDate: startDate.toISOString(),
      planExpiryDate: expiryDate.toISOString(),
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      durationDays: plan.durationDays || (plan.id === '6month' ? 180 : 30),
      updatedAt: new Date().toISOString()
    };

    // 1. Update the client site doc
    await updateDoc(clientRef, {
      ...subscriptionData,
      published: true
    });

    // 2. Persist subscription at user account level (so deleting a site does not delete the user's plan)
    if (ownerId) {
      try {
        await setDoc(doc(db, 'users', ownerId), {
          subscription: subscriptionData
        }, { merge: true });

        await setDoc(doc(db, 'subscriptions', ownerId), {
          ownerId,
          ...subscriptionData
        }, { merge: true });
      } catch (userErr) {
        console.error("Error saving user subscription record:", userErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Razorpay Verify Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
