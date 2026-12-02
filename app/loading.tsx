import React from 'react';
import Image from 'next/image';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF9F4] flex items-center justify-center p-4">
      <div className="text-center flex flex-col items-center space-y-4">
        {/* Official Logo */}
        <div className="relative w-52 h-40 sm:w-64 sm:h-48 animate-pulse overflow-hidden">
          <Image
            src="/assets/aistudio/IMG-20261201-WA0019_2b6d8722.jpg"
            alt="Signature Aura Developers"
            fill
            sizes="(max-width: 640px) 208px, 256px"
            className="object-cover object-center mix-blend-multiply"
            priority
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A44C] animate-ping" />
          <span className="text-[10px] tracking-widest text-[#777263] uppercase font-mono">
            Loading Luxury Experience...
          </span>
        </div>
      </div>
    </div>
  );
}
