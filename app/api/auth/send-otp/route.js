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
        <div style="font-family: sans-serif; text-align: center; padding: 20px; background-color: #ffffff;">
          <img src="https://files.catbox.moe/gai61k.png" alt="Sitezo Logo" style="width: 80px; height: auto; margin-bottom: 20px;" />
          
          <h2 style="color: #1e293b; margin-top: 0;">Your Verification Code</h2>
          <p style="color: #475569;">Please use the following 6-digit code to log in:</p>
          <div style="margin: 30px 0;">
            <h1 style="font-size: 36px; letter-spacing: 8px; color: #4f46e5; padding: 15px 30px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; display: inline-block; margin: 0;">${otp}</h1>
          </div>
          <p style="color: #94a3b8; font-size: 13px; margin-top: 30px;">This code expires in 10 minutes. If you didn't request this, you can safely ignore this email.</p>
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
