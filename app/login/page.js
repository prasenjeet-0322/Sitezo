"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { auth, db, googleProvider } from '../../lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { Loader2, ArrowLeft, Lock, Mail, Eye, ArrowRight, Check, X } from 'lucide-react';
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
  const [password, setPassword] = useState('');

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginStatus('loading');
    setCustomError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setLoginStatus('success');
      setTimeout(() => {
        router.push('/dashboard');
      }, 600);
    } catch (error) {
      console.error("Error logging in:", error);
      setLoginStatus('error');
      
      // Reset back to idle after a few seconds so user can try again
      setTimeout(() => {
        setLoginStatus('idle');
      }, 2500);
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
                Or <Link href="/signup" className="text-indigo-600 font-medium hover:text-indigo-500 transition-colors">create a new account</Link>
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

            <form className="space-y-5 relative z-10 mt-5" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="block w-full pl-11 pr-3 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="Enter your password"
                    className="block w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 cursor-pointer hover:text-slate-600 transition-colors">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded cursor-pointer"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                    Forgot password?
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <button
                  disabled={loginStatus === 'loading' || loginStatus === 'success'}
                  type="submit"
                  className={`group relative w-full flex justify-center py-3.5 px-4 border rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all shadow-md overflow-hidden ${
                    loginStatus === 'idle' || loginStatus === 'loading'
                      ? 'bg-white text-indigo-600 border-indigo-200 hover:border-indigo-300 focus:ring-indigo-500 shadow-indigo-100/50 hover:shadow-indigo-200/50' 
                      : loginStatus === 'success'
                      ? 'bg-white text-white border-transparent shadow-emerald-200 scale-95'
                      : 'bg-white text-white border-transparent focus:ring-red-500 shadow-red-200'
                  }`}
                >
                  {/* Pixel Grid Background Animation */}
                  <div className="absolute inset-0 grid grid-cols-10 grid-rows-4 z-0 pointer-events-none">
                    {Array.from({ length: 40 }).map((_, i) => {
                      const col = i % 10;
                      const row = Math.floor(i / 10);
                      const delay = (col + row) * 0.04; // Sweep from top-left to bottom-right
                      
                      let pixelColor = 'bg-transparent';
                      if (loginStatus === 'success') pixelColor = 'bg-emerald-600';
                      else if (loginStatus === 'error') pixelColor = 'bg-red-500';

                      return (
                        <div 
                          key={i} 
                          className={`w-full h-full transition-colors duration-200 ${pixelColor}`}
                          style={{ transitionDelay: `${delay}s` }}
                        />
                      );
                    })}
                  </div>

                  <div className="relative z-10 flex items-center justify-center">
                    {loginStatus === 'loading' ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" /> Verifying...
                      </div>
                    ) : loginStatus === 'success' ? (
                      <div className="flex items-center gap-2">
                        <Check className="w-5 h-5" /> Success!
                      </div>
                    ) : loginStatus === 'error' ? (
                      <div className="flex items-center gap-2">
                        <X className="w-5 h-5" /> Invalid Password
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 group-hover:scale-105 transition-transform">
                        Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
