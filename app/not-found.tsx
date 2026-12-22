import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Search, Building2, PhoneCall, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { BRAND_LOGO_URL } from '@/lib/config';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center">
        <div className="bg-white border border-[#E2DCCB] rounded-3xl p-8 sm:p-14 shadow-sm space-y-6 w-full max-w-2xl">
          <div className="relative w-48 h-32 sm:w-56 sm:h-36 mx-auto bg-white overflow-hidden">
            <Image
              src={BRAND_LOGO_URL}
              alt="Signature Aura Developers"
              fill
              unoptimized
              sizes="(max-width: 640px) 192px, 224px"
              className="object-contain object-center mix-blend-multiply"
              priority
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-semibold tracking-widest text-[#706028] uppercase">
              404 — Residence Not Found
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#302D22]">
              Property or Page Unlisted
            </h1>
            <p className="text-xs sm:text-sm text-[#777263] max-w-md mx-auto leading-relaxed font-light">
              The requested address or development dossier is unavailable or may have undergone private acquisition.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto touch-manipulation inline-flex items-center justify-center gap-2 bg-[#292719] hover:bg-[#706028] text-[#FAF9F4] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow min-h-[44px]"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>

            <Link
              href="/properties"
              className="w-full sm:w-auto touch-manipulation inline-flex items-center justify-center gap-2 bg-[#FAF9F4] hover:bg-[#F1EDE2] text-[#302D22] border border-[#E2DCCB] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all min-h-[44px]"
            >
              <Search className="w-4 h-4 text-[#C9A44C]" />
              <span>Browse Portfolio</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
