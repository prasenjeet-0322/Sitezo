import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="text-center md:text-left">
          <Link href="/" className="inline-block">
            <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-7 md:h-9 w-auto object-contain origin-left" />
          </Link>
          <p className="mt-2 text-slate-500 text-sm">
            Empowering small businesses online, instantly.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <Link href="/plans" className="hover:text-indigo-600 transition-colors">Plans</Link>
          <Link href="/#templates" className="hover:text-indigo-600 transition-colors">Templates</Link>
          <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
        </div>

      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-200 text-center text-sm text-slate-400">
        &copy; {new Date().getFullYear()} Sitezo. All rights reserved.
      </div>
    </footer>
  );
}
