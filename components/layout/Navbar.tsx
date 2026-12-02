'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Phone, 
  Heart, 
  ChevronRight
} from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/config';

function BrandLogo({ 
  onClick, 
  priority = true,
}: { 
  onClick?: () => void; 
  priority?: boolean;
}) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="flex items-center shrink-0 mr-2 sm:mr-4 group focus:outline-hidden"
      aria-label="Signature Aura Developers"
    >
      <div className="relative w-[128px] h-[66px] sm:w-[148px] sm:h-[76px] lg:w-[164px] lg:h-[84px] shrink-0 bg-white overflow-hidden">
        <Image
          src="/assets/aistudio/IMG-20261201-WA0019_2b6d8722.jpg?v=4"
          alt="Signature Aura Developers"
          fill
          unoptimized
          sizes="(max-width: 640px) 128px, (max-width: 1024px) 148px, 164px"
          className="object-contain object-center mix-blend-multiply"
          priority={priority}
        />
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const pathname = usePathname();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateSaved = () => {
      if (typeof window !== 'undefined') {
        try {
          const saved = JSON.parse(localStorage.getItem('aura_saved_properties') || '[]');
          setSavedCount(saved.length);
        } catch {
          setSavedCount(0);
        }
      }
    };
    updateSaved();
    window.addEventListener('storage', updateSaved);
    window.addEventListener('aura_favorites_updated', updateSaved);
    return () => {
      window.removeEventListener('storage', updateSaved);
      window.removeEventListener('aura_favorites_updated', updateSaved);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'Projects', href: '/projects' },
    { name: 'Locations', href: '/locations' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      style={{ position: 'sticky', top: 0, zIndex: 30 }}
      className={`sticky top-0 left-0 right-0 w-full z-30 bg-white border-b border-stone-200 transition-shadow duration-200 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px] sm:h-[86px] lg:h-[94px]">
          
          {/* Brand Logo */}
          <BrandLogo />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.16em] transition-colors relative py-2 whitespace-nowrap shrink-0 ${
                    isActive 
                      ? 'text-[#706028] font-bold' 
                      : 'text-[#292719] font-medium hover:text-[#706028]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#706028] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            {/* Saved properties button */}
            <Link 
              href="/properties?filter=saved"
              className="relative w-10 h-10 flex items-center justify-center rounded-full bg-stone-50 border border-stone-200 hover:border-[#706028] text-[#292719] hover:text-[#706028] transition-colors"
              title="Saved Properties"
              aria-label={`View saved properties (${savedCount})`}
            >
              <Heart className="w-4 h-4 text-[#706028]" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A44C] text-[#292719] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {savedCount}
                </span>
              )}
            </Link>

            {/* Direct Call Concierge CTA */}
            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-[#292719] hover:bg-[#706028] text-white text-xs font-semibold tracking-wider uppercase px-5 py-2.5 rounded-lg transition-colors min-h-[42px] whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5D18A]" />
              <span>Schedule Call</span>
            </a>
          </div>

          {/* Mobile & Tablet Header Controls (Touch targets >= 44x44px) */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Link
              href="/properties?filter=saved"
              className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] border border-stone-200 bg-stone-50 rounded-lg hover:border-[#706028] transition-colors"
              aria-label={`Saved properties (${savedCount})`}
            >
              <Heart className="w-4 h-4 text-[#706028]" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C9A44C] text-[#292719] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {savedCount}
                </span>
              )}
            </Link>

            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              aria-label="Call concierge desk"
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] border border-stone-200 bg-stone-50 rounded-lg hover:border-[#706028] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#706028]" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] hover:text-[#706028] transition-colors border border-stone-200 bg-stone-50 rounded-lg focus:outline-hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Overlay: Higher z-index (z-50) than navbar (z-30) */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-50 pointer-events-auto"
          aria-modal="true"
          role="dialog"
          aria-label="Mobile Navigation Menu"
        >
          {/* Backdrop below dropdown */}
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity duration-200"
            onClick={() => setMobileMenuOpen(false)} 
            aria-hidden="true"
          />

          {/* Absolute positioning for the mobile menu content */}
          <div className="absolute top-0 left-0 right-0 w-full bg-white text-[#292719] border-b border-stone-200 shadow-xl max-h-[92dvh] overflow-y-auto overscroll-contain z-50">
            {/* Header row inside menu overlay aligned with top bar */}
            <div className="flex items-center justify-between h-[76px] sm:h-[86px] px-4 sm:px-6 border-b border-stone-200 bg-white">
              <BrandLogo 
                onClick={() => setMobileMenuOpen(false)} 
                priority={false}
              />

              <div className="flex items-center gap-1.5 shrink-0">
                <Link
                  href="/properties?filter=saved"
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] border border-stone-200 bg-stone-50 rounded-lg"
                  aria-label={`Saved properties (${savedCount})`}
                >
                  <Heart className="w-4 h-4 text-[#706028]" />
                  {savedCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#C9A44C] text-[#292719] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {savedCount}
                    </span>
                  )}
                </Link>

                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  aria-label="Call concierge desk"
                  className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] border border-stone-200 bg-stone-50 rounded-lg"
                >
                  <Phone className="w-4 h-4 text-[#706028]" />
                </a>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#292719] hover:text-[#706028] transition-colors border border-stone-200 rounded-lg bg-stone-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Menu Links */}
            <div className="px-6 py-5 flex flex-col space-y-1 bg-white">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between min-h-[48px] py-2 px-2 text-base border-b border-stone-100 transition-colors ${
                    pathname === link.href ? 'text-[#706028] font-bold' : 'text-[#292719] font-medium hover:text-[#706028]'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#706028]" />
                </Link>
              ))}

              <Link
                href="/properties?filter=saved"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-[48px] py-2 px-2 text-base text-[#292719] font-medium hover:text-[#706028] border-b border-stone-100"
              >
                <span className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-[#706028]" />
                  Saved Residences ({savedCount})
                </span>
                <ChevronRight className="w-4 h-4 text-[#706028]" />
              </Link>

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  className="w-full min-h-[48px] text-center bg-[#292719] hover:bg-[#706028] text-white py-3 rounded-lg text-sm tracking-wide font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E5D18A]" />
                  Call Concierge: {BUSINESS_CONFIG.phoneNumber}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
