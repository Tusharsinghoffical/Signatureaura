import React from 'react';
import Image from 'next/image';
import { BRAND_LOGO_URL } from '@/lib/config';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF9F4] flex items-center justify-center p-4">
      <div className="text-center flex flex-col items-center space-y-4">
        {/* Official Logo */}
        <div className="relative w-52 h-28 sm:w-64 sm:h-36 animate-pulse overflow-hidden bg-white">
          <Image
            src={BRAND_LOGO_URL}
            alt="Signature Aura Developers"
            fill
            unoptimized
            sizes="(max-width: 640px) 208px, 256px"
            className="object-contain object-center mix-blend-multiply"
            priority
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A44C] animate-ping" />
          <span className="text-[10px] tracking-widest text-[#777263] uppercase font-mono">
            Loading Residences...
          </span>
        </div>
      </div>
    </div>
  );
}
