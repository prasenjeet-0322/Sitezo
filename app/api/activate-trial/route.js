import { NextResponse } from 'next/server';
import { db } from '../../../lib/firebase';
import { doc, updateDoc, getDoc, setDoc } from 'firebase/firestore';

export async function POST(req) {
  try {
    const body = await req.json();
    const { clientId, ownerId } = body;

    if (!clientId) {
      return NextResponse.json({ error: 'Missing clientId' }, { status: 400 });
    }

    const clientRef = doc(db, 'clients', clientId);
    const clientSnap = await getDoc(clientRef);

    if (!clientSnap.exists()) {
      return NextResponse.json({ error: 'Website not found' }, { status: 404 });
    }

    const clientData = clientSnap.data();
    const siteOwnerId = ownerId || clientData.ownerId;

    const startDate = new Date();
    // 1-Day Trial: exactly 24 hours from now
    const expiryDate = new Date(startDate.getTime() + 1 * 24 * 60 * 60 * 1000);

    const trialData = {
      planId: 'free-trial',
      planStatus: 'active',
      planStartDate: startDate.toISOString(),
      planExpiryDate: expiryDate.toISOString(),
      durationDays: 1,
      paymentStatus: 'trial',
      published: true,
      updatedAt: new Date().toISOString()
    };

    // 1. Update the client site doc
    await updateDoc(clientRef, {
      ...trialData
    });

    // 2. Update user doc if ownerId is available
    if (siteOwnerId) {
      try {
        await setDoc(doc(db, 'users', siteOwnerId), {
          subscription: trialData
        }, { merge: true });

        await setDoc(doc(db, 'subscriptions', siteOwnerId), {
          ownerId: siteOwnerId,
          ...trialData
        }, { merge: true });
      } catch (userErr) {
        console.warn("Could not save trial to user doc:", userErr);
      }
    }

    return NextResponse.json({ 
      success: true, 
      planExpiryDate: expiryDate.toISOString() 
    });
  } catch (error) {
    console.error('Activate Trial Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
