import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import crypto from 'crypto';

export async function POST(req) {
  try {
    const { email, otp } = await req.json();

    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
    }

    const otpRef = doc(db, 'otps', email);
    const otpSnap = await getDoc(otpRef);

    if (!otpSnap.exists()) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
    }

    const data = otpSnap.data();

    // Check if the OTP matches
    if (data.otp !== otp) {
      return NextResponse.json({ error: 'Incorrect OTP' }, { status: 400 });
    }

    // Check if OTP is expired (e.g., older than 10 minutes)
    // Firestore serverTimestamp is saved as a Timestamp object
    const now = new Date();
    const createdAt = data.createdAt?.toDate() || new Date();
    const diffInMinutes = (now - createdAt) / (1000 * 60);

    if (diffInMinutes > 10) {
      await deleteDoc(otpRef); // Clean up expired OTP
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
    }

    // Success! The OTP is correct and hasn't expired.
    // Delete the OTP so it can't be reused.
    await deleteDoc(otpRef);

    // Generate a secure, deterministic dummy password for Firebase Auth
    // We use the email and the GMAIL_APP_PASSWORD as a salt
    const salt = process.env.GMAIL_APP_PASSWORD || 'fallback_salt_sitezo_123!';
    const dummyPassword = crypto.createHash('sha256').update(email.toLowerCase() + salt).digest('hex').substring(0, 16);

    return NextResponse.json({ success: true, dummyPassword });

  } catch (error) {
    console.error('Verify OTP Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
