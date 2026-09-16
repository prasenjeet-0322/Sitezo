"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { auth, db, googleProvider } from '../../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { Loader2, ArrowLeft, Mail, ArrowRight, KeyRound } from 'lucide-react';
import Link from 'next/link';
import CursorGrid from '../../components/CursorGrid';

function GoogleIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function Login() {
  const router = useRouter();
  const [loginStatus, setLoginStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [googleLoading, setGoogleLoading] = useState(false);
  const [customError, setCustomError] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Email, 2: OTP

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setCustomError('');

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if user has an existing website / client record
      const q = query(collection(db, 'clients'), where('ownerId', '==', user.uid));
      const snap = await getDocs(q);

      if (!snap.empty) {
        router.push('/dashboard');
      } else {
        const qEmail = query(collection(db, 'clients'), where('ownerEmail', '==', user.email));
        const snapEmail = await getDocs(qEmail);
        if (!snapEmail.empty) {
          router.push('/dashboard');
        } else {
          router.push('/create');
        }
      }
    } catch (err) {
      console.error("Google Sign-In Error:", err);
      if (err.code === 'auth/account-exists-with-different-credential') {
        setCustomError('An account with this email already exists. Please sign in with your email and password instead.');
      } else if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        // User voluntarily closed popup
      } else {
        setCustomError(err.message || 'Failed to sign in with Google. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoginStatus('loading');
    setCustomError('');

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
      
      setLoginStatus('idle');
      setStep(2); // Move to OTP step
    } catch (err) {
      setLoginStatus('error');
      setCustomError(err.message);
      setTimeout(() => setLoginStatus('idle'), 3000);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoginStatus('loading');
    setCustomError('');

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Invalid OTP');

      // Successfully verified on server, now log into Firebase silently
      try {
        await signInWithEmailAndPassword(auth, email, data.dummyPassword);
      } catch (fbErr) {
        if (fbErr.code === 'auth/user-not-found' || fbErr.code === 'auth/invalid-credential') {
          // If the Firebase user doesn't exist yet, create it silently
          await createUserWithEmailAndPassword(auth, email, data.dummyPassword);
        } else {
          throw fbErr;
        }
      }

      setLoginStatus('success');
      
      // Check if user has an existing website / client record
      const user = auth.currentUser;
      if (user) {
        const q = query(collection(db, 'clients'), where('ownerId', '==', user.uid));
        const snap = await getDocs(q);
        
        if (!snap.empty) {
          setTimeout(() => router.push('/dashboard'), 600);
          return;
        }
      }
      setTimeout(() => router.push('/create'), 600);

    } catch (err) {
      console.error("Error verifying OTP:", err);
      setLoginStatus('error');
      setCustomError(err.message);
      setTimeout(() => setLoginStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] font-sans relative overflow-hidden flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-[pulse_4s_ease-in-out_infinite]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none translate-x-1/3 -translate-y-1/3 animate-[pulse_6s_ease-in-out_infinite_alternate]"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none"></div>

      <Link href="/" className="absolute top-8 left-4 md:left-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 z-20">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="max-w-md w-full mx-auto flex items-center justify-center relative z-10 mt-12 lg:mt-0">
        
        {/* Right Side Card */}
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white/50 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 shadow-2xl shadow-indigo-200/40 border border-white/80 relative">
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0 pointer-events-auto">
              <CursorGrid
                cellSize={70}
                color="#4F46E5"
                radius={120}
                falloff="smooth"
                holdTime={300}
                fadeDuration={600}
                lineWidth={1}
                maxOpacity={0.6}
                fillOpacity={0.1}
                gridOpacity={0}
                cellRadius={8}
                clickPulse
                pulseSpeed={600}
              />
            </div>
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white/70 backdrop-blur-md rounded-full flex items-center justify-center border border-white shadow-sm overflow-hidden p-2 z-20">
              <Image src="/favicon.png" alt="Icon" width={32} height={32} className="w-full h-full object-contain" />
            </div>

            <div className="text-center mt-4 mb-6 relative z-10 pointer-events-none">
              <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
              <p className="mt-2 text-sm text-slate-500 pointer-events-auto">
                Or <Link href="/create" className="text-indigo-600 font-medium hover:text-indigo-500 transition-colors">create a new account</Link>
              </p>
            </div>

            <div className="space-y-4 relative z-10">
              {/* Google Sign In Button */}
              <button
                type="button"
                disabled={googleLoading || loginStatus === 'loading'}
                onClick={handleGoogleSignIn}
                className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl border border-slate-300 hover:border-slate-400 shadow-sm hover:shadow transition-all flex items-center justify-center gap-3 disabled:opacity-60 active:scale-[0.99]"
              >
                {googleLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                ) : (
                  <GoogleIcon className="w-5 h-5" />
                )}
                <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 select-none">
                  or continue with email
                </span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              {customError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium animate-in fade-in">
                  {customError}
                </div>
              )}
            </div>


          </div>
        </div>
      </div>
    </div>
  );
}
