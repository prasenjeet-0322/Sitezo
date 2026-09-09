import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP to Firestore
    const otpRef = doc(db, 'otps', email);
    await setDoc(otpRef, {
      otp,
      createdAt: serverTimestamp(),
    });

    // Create a Nodemailer transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send the email using Nodemailer
    const mailOptions = {
      from: `"Sitezo Support" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Your Sitezo Login Code',
      html: `
        <div style="font-family: sans-serif; text-align: center; padding: 20px;">
          <h2>Your Verification Code</h2>
          <p>Please use the following 6-digit code to log in:</p>
          <h1 style="font-size: 32px; letter-spacing: 5px; color: #3b82f6; padding: 10px; background: #f3f4f6; border-radius: 8px; display: inline-block;">${otp}</h1>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">This code expires in 10 minutes.</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error('Send OTP Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
