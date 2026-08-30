import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { plans } from '../../../lib/plans';
import { db } from '../../../lib/firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';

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
    
    // Compute expiry date stacking if already active
    const startDate = new Date();
    const clientSnap = await getDoc(clientRef);
    
    if (!clientSnap.exists()) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }
    
    const clientData = clientSnap.data();
    
    let expiryDate = new Date();
    if (clientData.planStatus === 'active' && clientData.planExpiryDate) {
      const currentExpiry = new Date(clientData.planExpiryDate);
      if (currentExpiry > startDate) {
        expiryDate = currentExpiry; // Start from current expiry
      }
    }
    
    expiryDate.setDate(expiryDate.getDate() + plan.durationDays);

    await updateDoc(clientRef, {
      planId: plan.id,
      planStatus: 'active',
      planStartDate: startDate.toISOString(),
      planExpiryDate: expiryDate.toISOString(),
      published: true
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Razorpay Verify Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
