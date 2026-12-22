'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { RotateCcw, Home, AlertCircle, Phone } from 'lucide-react';
import { BRAND_LOGO_URL, BUSINESS_CONFIG } from '@/lib/config';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled runtime application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex items-center justify-center p-4">
      <div className="bg-white border border-[#E2DCCB] rounded-3xl p-8 sm:p-12 shadow-sm max-w-xl w-full text-center space-y-6">
        <div className="relative w-44 h-24 sm:w-52 sm:h-28 mx-auto bg-white overflow-hidden">
          <Image
            src={BRAND_LOGO_URL}
            alt="Signature Aura Developers"
            fill
            unoptimized
            sizes="(max-width: 640px) 176px, 208px"
            className="object-contain object-center mix-blend-multiply"
          />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-semibold tracking-widest text-[#706028] uppercase">
            Signature Aura™ System Notice
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-[#302D22]">
            An Unexpected Glitch Occurred
          </h1>
          <p className="text-xs sm:text-sm text-[#777263] leading-relaxed font-light">
            We apologize for the momentary inconvenience. Our advisory desk and systems are operating smoothly. You may reload the view or contact our private concierge desk.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#292719] hover:bg-[#706028] text-[#FAF9F4] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reload View</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FAF9F4] hover:bg-[#F1EDE2] text-[#302D22] border border-[#E2DCCB] text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all min-h-[44px]"
          >
            <Home className="w-4 h-4 text-[#C9A44C]" />
            <span>Return Home</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-[#E2DCCB] text-xs text-[#777263]">
          Concierge Hotline: <a href={`tel:${BUSINESS_CONFIG.phoneRaw}`} className="text-[#302D22] font-medium hover:text-[#706028] hover:underline">{BUSINESS_CONFIG.phoneNumber}</a>
        </div>
      </div>
    </div>
  );
}
