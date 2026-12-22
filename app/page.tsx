'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  MapPin, 
  Building2, 
  ArrowRight, 
  ArrowUpRight, 
  ShieldCheck, 
  Award, 
  Users2, 
  Clock, 
  Star, 
  ChevronRight,
  Phone,
  MessageSquare,
  Sparkles,
  Building,
  Key,
  CheckCircle2,
  Send,
  Camera
} from 'lucide-react';
import { BRAND_LOGO_URL, BUSINESS_CONFIG, getWhatsAppLink, createWhatsAppRedirectUrl, redirectToWhatsApp } from '@/lib/config';
import { createStoredLead, validateGenuineContact } from '@/lib/client-storage';
import { SAMPLE_PROPERTIES, SAMPLE_PROJECTS, SAMPLE_LOCATIONS, SAMPLE_TESTIMONIALS } from '@/lib/data/sample-data';
import PropertyCard from '@/components/properties/PropertyCard';
import CostCalculator from '@/components/properties/CostCalculator';
import CompareDrawer from '@/components/properties/CompareDrawer';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactSystem from '@/components/floating/FloatingContactSystem';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';
import { getOptimizedImageUrl, SHIMMER_BLUR_DATA_URL } from '@/lib/utils';

const FOUNDING_PARTNERS = [
  {
    name: 'Rakesh Desale Patil',
    gender: 'Male',
    role: 'Partner & Director',
    division: 'Strategic Land Acquisitions & Developer Alliances',
    initials: 'RDP',
    market: 'Pune Prime Corridors',
    bio: 'Founding Partner at Signature Aura Pvt. Ltd., steering land parcel aggregations, institutional builder joint ventures, and marquee luxury residential developments.',
    photo: '/assets/aistudio/Rakesh_Desale_Patil_544a95af.png',
  },
  {
    name: 'Uma Bhandwalkar',
    gender: 'Female',
    role: 'Partner & Director',
    division: 'Luxury Residential Advisory & Private Client Desk',
    initials: 'UB',
    market: 'High-End Residential & Penthouses',
    bio: 'Partner at Signature Aura Pvt. Ltd., leading bespoke residential acquisitions, trophy penthouses, gated community villas, and high-net-worth investor advisory.',
    photo: '/assets/aistudio/Uma_Bhandwalkar_abfb2459.png',
  },
  {
    name: 'Akshay Bhote',
    gender: 'Male',
    role: 'Partner & Director',
    division: 'Commercial Capital & Legal Due Diligence',
    initials: 'AB',
    market: 'Commercial & Institutional Assets',
    bio: 'Partner at Signature Aura Pvt. Ltd., overseeing corporate floor-plate leasing, Grade-A IT park investments, 30-year forensic title verifications, and statutory MahaRERA governance.',
    photo: '/assets/aistudio/Akshay_Bhote_6f7abe9a.png',
  },
  {
    name: 'Rama Bhote',
    gender: 'Female',
    role: 'Partner & Director',
    division: 'Portfolio Asset Management & Global NRI Concierge',
    initials: 'RB',
    market: 'NRI Wealth & Lifestyle Estates',
    bio: 'Partner at Signature Aura Pvt. Ltd., directing asset management, cross-border NRI investment advisory, client concierge protocols, and long-term portfolio appreciation strategies.',
    photo: '/assets/aistudio/Rama_Bhote_553cdb9d.png',
  }
];

export default function HomePage() {
  const router = useRouter();
  
  // Hero search bar state
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'commercial'>('buy');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [keyword, setKeyword] = useState('');

  // Quick enquiry form on homepage
  const [homeContact, setHomeContact] = useState({
    name: '',
    phone: '',
    email: '',
    service: '2 BHK Residence (₹45L – ₹85L)',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [redirectWhatsAppUrl, setRedirectWhatsAppUrl] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (activeTab === 'buy') params.set('listingType', 'buy');
    else if (activeTab === 'rent') params.set('listingType', 'rent');
    else if (activeTab === 'commercial') params.set('category', 'commercial');

    if (selectedCity && selectedCity !== 'All Cities') params.set('city', selectedCity);
    if (selectedType && selectedType !== 'All Asset Types') params.set('propertyType', selectedType);
    if (keyword.trim()) params.set('q', keyword.trim());

    router.push(`/properties?${params.toString()}`);
  };

  const handleHomeContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateGenuineContact({
      fullName: homeContact.name,
      phone: homeContact.phone,
      email: homeContact.email,
    });
    if (!check.valid) return;
    setIsSubmitting(true);
    try {
      createStoredLead({
        fullName: homeContact.name,
        phone: homeContact.phone,
        email: homeContact.email,
        leadSource: 'contact_form',
        budget: homeContact.service,
        message: homeContact.message || `Inquiry from homepage contact section for ${homeContact.service}.`
      });

      const waUrl = createWhatsAppRedirectUrl({
        title: 'HOMEPAGE ADVISORY INQUIRY',
        fullName: homeContact.name,
        phone: homeContact.phone,
        email: homeContact.email,
        interest: homeContact.service,
        notes: homeContact.message || 'I would like to explore property opportunities with your advisory team.',
        origin: 'Homepage Contact Form'
      });

      setRedirectWhatsAppUrl(waUrl);
      setContactSuccess(true);
      
      // Auto-redirect to WhatsApp
      redirectToWhatsApp(waUrl);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const featuredProperties = SAMPLE_PROPERTIES.filter(p => p.isFeatured).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col selection:bg-[#C9A44C]/20">
      
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Responsive Navigation Bar */}
      <Navbar />

      <main className="flex-1 pb-24 md:pb-0">

        {/* =========================================================================
            3. HERO SECTION WITH EDITORIAL REAL ESTATE PHOTOGRAPHY & SEARCH
           ========================================================================= */}
        <section className="relative min-h-[85vh] min-h-[85dvh] lg:min-h-[88vh] lg:min-h-[88dvh] flex items-center justify-center overflow-hidden bg-[#292719]">
          {/* Background Photography */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
              alt="Signature Aura Developers Luxury Residences"
              fill
              priority
              quality={80}
              sizes="100vw"
              placeholder="blur"
              blurDataURL={SHIMMER_BLUR_DATA_URL}
              className="object-cover object-center scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#292719]/80 via-[#292719]/65 to-[#1F1D13]/90" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28 text-center flex flex-col items-center min-w-0">
            
            {/* Prominent Hero Brand Logo Badge + Kicker */}
            <div className="flex flex-col items-center gap-3 mb-5 sm:mb-7">
              <div className="relative w-40 h-[84px] sm:w-48 sm:h-[100px] md:w-56 md:h-[114px] rounded-2xl bg-white overflow-hidden ring-2 ring-[#C9A44C] shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
                <Image
                  src={BRAND_LOGO_URL}
                  alt="Signature Aura Developers"
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 160px, (max-width: 768px) 192px, 224px"
                  className="object-contain object-center p-1.5"
                  priority
                />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/10 rounded-full border border-white/20 text-stone-200 text-[11px] sm:text-xs tracking-widest uppercase shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-[#E5D18A]" />
                <span className="font-medium tracking-wider">MahaRERA Verified · ₹ 45L to ₹ 85L</span>
              </div>
            </div>

            {/* Headline with fluid clamp typography */}
            <h1 className="font-serif text-[clamp(1.75rem,4.5vw+0.5rem,3.75rem)] font-normal text-white max-w-4xl tracking-tight leading-[1.15] text-center w-full min-w-0">
              Find a Place Where Your <br className="hidden sm:inline" />
              <span className="italic font-light text-[#E5D18A]">Next Chapter Begins.</span>
            </h1>

            {/* Supporting description */}
            <p className="mt-3 sm:mt-5 text-xs sm:text-base lg:text-lg text-stone-300 max-w-2xl font-light leading-relaxed text-center w-full min-w-0 px-2">
              MahaRERA-verified 2 & 3 BHK residences and direct developer advisory across Pune, Nashik, and Panvel (Mumbai).
            </p>

            {/* Property Search Interface Card */}
            <div className="w-full max-w-4xl mt-6 sm:mt-10 bg-white/97 p-4 sm:p-6 rounded-2xl shadow-2xl border border-white/40 text-left min-w-0 box-border">
              
              {/* Category Selector Tabs (swipeable horizontal strip) */}
              <div className="flex items-center gap-1.5 sm:gap-2 border-b border-[#E2DCCB] pb-3 sm:pb-4 mb-4 overflow-x-auto scrollbar-none flex-nowrap w-full min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('buy')}
                  className={`text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 min-h-[40px] rounded-lg whitespace-nowrap transition-all ${
                    activeTab === 'buy'
                      ? 'bg-[#292719] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  2 & 3 BHK Homes
                </button>
                <a
                  href="#emi-calculator"
                  className="text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 min-h-[40px] rounded-lg whitespace-nowrap transition-all text-[#706028] hover:bg-[#F1EDE2] inline-flex items-center"
                >
                  EMI & Stamp Duty
                </a>
                <Link
                  href="/projects"
                  className="text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 min-h-[40px] rounded-lg whitespace-nowrap transition-all text-stone-600 hover:text-stone-900 inline-flex items-center"
                >
                  Site Progress
                </Link>
              </div>

              {/* Search Form Inputs */}
              <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center w-full min-w-0">
                
                {/* Location Select */}
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                    City / Location
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#C9A44C] absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none pl-9 pr-3 py-2.5 min-h-[44px] rounded-lg text-base sm:text-sm text-[#302D22]"
                    >
                      <option value="All Cities">All 3 Locations</option>
                      <option value="Pune">Pune (Baner-Sus & Balewadi)</option>
                      <option value="Nashik">Nashik (Gangapur Road)</option>
                      <option value="Panvel, Mumbai">Panvel, Mumbai (New Panvel)</option>
                    </select>
                  </div>
                </div>

                {/* Configuration Select */}
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                    Home Configuration
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-[#C9A44C] absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none pl-9 pr-3 py-2.5 min-h-[44px] rounded-lg text-base sm:text-sm text-[#302D22]"
                    >
                      <option value="All Asset Types">All 2 & 3 BHK Homes</option>
                      <option value="Apartment">MahaRERA Apartments</option>
                    </select>
                  </div>
                </div>

                {/* Keyword search input */}
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
                    Locality or Keyword
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. Baner, Gangapur Road, New Panvel..."
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      suppressHydrationWarning
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none pl-9 pr-3 py-2.5 min-h-[44px] rounded-lg text-base sm:text-sm text-[#302D22] placeholder:text-stone-400"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="sm:col-span-12 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C9A44C]" />
                    <span>Verified RERA documentation for every single listing</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#292719] hover:bg-[#C9A44C] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-8 py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>Search Residences</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>

            </div>

          </div>
        </section>

        {/* =========================================================================
            8. FEATURED PROPERTIES SECTION
           ========================================================================= */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                Curated Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                Featured 2 & 3 BHK Residences
              </h2>
              <p className="text-sm text-stone-600 mt-2 max-w-xl">
                MahaRERA-verified 2 & 3 BHK homes priced ₹ 45 Lakh to ₹ 85 Lakh across Pune, Nashik, and Panvel (Mumbai). Tap Compare on any card to review up to 3 homes side by side.
              </p>
            </div>

            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#302D22] hover:text-[#706028] uppercase transition-colors"
            >
              <span>View All {SAMPLE_PROPERTIES.length} Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} viewMode="grid" />
            ))}
          </div>

          <div className="mt-14">
            <CostCalculator id="emi-calculator" />
          </div>
        </section>

        {/* =========================================================================
            9. EXPLORE BY PROPERTY TYPE
           ========================================================================= */}
        <section className="cv-auto py-16 bg-[#F1EDE2] border-y border-[#E2DCCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                Specialized Asset Classes
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                Explore by Property Category
              </h2>
              <p className="text-sm text-stone-600 mt-2">
                Tailored residential discovery across our three core Maharashtra growth corridors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <Link 
                href="/properties?city=Pune" 
                className="group bg-white p-6 rounded-xl border border-[#E2DCCB] hover:border-[#C9A44C] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mb-4 group-hover:scale-105 transition-transform">
                    <Building className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg text-[#302D22] group-hover:text-[#706028] transition-colors">
                    Pune IT Corridor Homes
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Smart 2 BHK MahaRERA residences near Baner High Street and Hinjawadi IT Park.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2DCCB] flex items-center justify-between text-xs text-[#777263]">
                  <span>Baner-Sus, Balewadi</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A44C]" />
                </div>
              </Link>

              <Link 
                href="/properties?city=Panvel%2C%20Mumbai" 
                className="group bg-white p-6 rounded-xl border border-[#E2DCCB] hover:border-[#C9A44C] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mb-4 group-hover:scale-105 transition-transform">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg text-[#302D22] group-hover:text-[#706028] transition-colors">
                    Panvel High-Rise Towers
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Modern 2 BHK high-rise residences and OC-ready homes near Navi Mumbai Airport & Atal Setu.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2DCCB] flex items-center justify-between text-xs text-[#777263]">
                  <span>New Panvel, Mumbai</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A44C]" />
                </div>
              </Link>

              <Link 
                href="/properties?city=Nashik" 
                className="group bg-white p-6 rounded-xl border border-[#E2DCCB] hover:border-[#C9A44C] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mb-4 group-hover:scale-105 transition-transform">
                    <Key className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg text-[#302D22] group-hover:text-[#706028] transition-colors">
                    Nashik Green Enclaves
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Spacious ready-to-move 3 BHK homes along Gangapur Road with calm green vistas and zero GST.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2DCCB] flex items-center justify-between text-xs text-[#777263]">
                  <span>Gangapur Road, Nashik</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A44C]" />
                </div>
              </Link>

              <Link 
                href="/projects" 
                className="group bg-white p-6 rounded-xl border border-[#E2DCCB] hover:border-[#C9A44C] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mb-4 group-hover:scale-105 transition-transform">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg text-[#302D22] group-hover:text-[#706028] transition-colors">
                    Direct Flagship Launches
                  </h3>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Direct developer allocations with live construction walkthroughs and flexible bank loan plans.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E2DCCB] flex items-center justify-between text-xs text-[#777263]">
                  <span>Pune & Panvel, Mumbai</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A44C]" />
                </div>
              </Link>

            </div>
          </div>
        </section>

        {/* =========================================================================
            10. POPULAR LOCATIONS
           ========================================================================= */}
        <section className="cv-auto py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                Our 3 Prime Locations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                Pune, Nashik & Panvel (Mumbai)
              </h2>
              <p className="text-sm text-stone-600 mt-2 max-w-xl">
                Focused advisory desks operating across Maharashtra’s three highest-value residential corridors.
              </p>
            </div>

            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#302D22] hover:text-[#706028] uppercase transition-colors"
            >
              <span>Explore All 3 Locations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SAMPLE_LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                href={`/locations/${loc.slug}`}
                className="group relative h-80 rounded-xl overflow-hidden bg-[#292719] shadow-xs hover:shadow-xl transition-all"
              >
                {loc.heroImage && (
                  <SmartPropertyImage
                    src={getOptimizedImageUrl(loc.heroImage, 640, 75)}
                    alt={loc.name}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    containerRatio={1.2}
                    loading="lazy"
                    hoverZoom
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded">
                  {loc.avgPricePerSqFt}
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] tracking-widest uppercase text-[#C9A44C] block mb-1">
                    {loc.state}
                  </span>
                  <h3 className="font-serif text-2xl group-hover:text-[#E5D18A] transition-colors">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-stone-300 mt-1 line-clamp-1">
                    {loc.tagline}
                  </p>
                  
                  <div className="mt-3 flex items-center justify-between text-xs text-stone-300 pt-3 border-t border-white/20">
                    <span>{loc.activeListingsCount} Active Listings</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Properties <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* =========================================================================
            13. FEATURED PROJECTS AND DEVELOPMENTS
           ========================================================================= */}
        <section className="cv-auto py-20 bg-[#292719] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                  Flagship Collaborations
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-white mt-1">
                  Landmark Developments
                </h2>
                <p className="text-sm text-stone-400 mt-2 max-w-xl">
                  Direct developer allocations with live construction photos, walkthrough videos, and bank-approved home loan support.
                </p>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#C9A44C] hover:text-white uppercase transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SAMPLE_PROJECTS.map((proj) => {
                const photoCount = proj.constructionGallery?.length || 0;
                const videoCount = proj.constructionVideos?.length || 0;
                const previewPhotos = proj.constructionGallery?.slice(0, 4) || [];

                return (
                  <div 
                    key={proj.id}
                    className="bg-[#363322] border border-[#413D28] hover:border-[#C9A44C]/60 rounded-xl overflow-hidden shadow-lg transition-all group flex flex-col justify-between"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#292719] flex items-center justify-center">
                      {proj.heroImage ? (
                        <SmartPropertyImage
                          src={getOptimizedImageUrl(proj.heroImage, 640, 75)}
                          alt={proj.title}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          containerRatio={4 / 3}
                          loading="lazy"
                          hoverZoom
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-2 text-[#E5D18A]/80 p-6 text-center">
                          <Camera className="w-7 h-7 text-[#C9A44C]" />
                          <span className="text-[11px] uppercase tracking-widest">Photo Coming Soon</span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3 bg-[#292719]/80 text-[#C9A44C] text-[10px] tracking-wider uppercase px-2.5 py-1 rounded backdrop-blur-xs font-medium">
                        {proj.status}
                      </div>
                      {(photoCount > 0 || videoCount > 0) && (
                        <div className="absolute bottom-3 left-3 bg-[#292719]/85 text-stone-200 text-[10px] tracking-wide px-2.5 py-1 rounded backdrop-blur-xs font-medium">
                          {photoCount} Site Photos{videoCount > 0 ? ` · ${videoCount} Videos` : ''}
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-xs text-[#C9A44C] block mb-1">
                          {proj.locality}, {proj.city}
                        </span>
                        <h3 className="font-serif text-2xl text-white group-hover:text-[#E5D18A] transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                          {proj.tagline}
                        </p>

                        {previewPhotos.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-[#413D28]">
                            <div className="flex items-center justify-between text-[11px] mb-2">
                              <span className="text-stone-400 uppercase tracking-wider font-semibold">
                                Project Work Gallery
                              </span>
                              <Link
                                href={`/projects/${proj.slug}#project-work`}
                                className="text-[#C9A44C] hover:text-white transition-colors font-medium"
                              >
                                Inspect All
                              </Link>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                              {previewPhotos.map((item) => (
                                <Link
                                  key={item.id}
                                  href={`/projects/${proj.slug}#project-work`}
                                  className="relative aspect-[4/3] rounded overflow-hidden bg-[#292719] border border-[#413D28] hover:border-[#C9A44C] transition-colors"
                                  title={item.title}
                                >
                                  <Image
                                    src={getOptimizedImageUrl(item.imageUrl, 320, 75)}
                                    alt={item.title}
                                    fill
                                    loading="lazy"
                                    sizes="120px"
                                    className="object-contain object-center"
                                    referrerPolicy="no-referrer"
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="mt-4 pt-4 border-t border-[#413D28] space-y-1.5 text-xs text-stone-300">
                          <div className="flex justify-between">
                            <span className="text-stone-500">Starting From:</span>
                            <span className="font-medium text-white">{proj.priceStartingFrom}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">Handover:</span>
                            <span>{proj.completionDate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">RERA:</span>
                            <span className="text-stone-400 font-mono text-[11px]">{proj.reraNumber}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#413D28] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-4">
                          <Link
                            href={`/projects/${proj.slug}`}
                            className="text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#E5D18A] flex items-center gap-1 transition-colors"
                          >
                            <span>Project Dossier</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href={`/projects/${proj.slug}#project-work`}
                            className="text-xs font-medium text-stone-300 hover:text-[#E5D18A] transition-colors"
                          >
                            Project Work
                          </Link>
                        </div>
                        
                        <a
                          href={getWhatsAppLink(`Hello Signature Aura, please share the confidential brochure and unit plans for ${proj.title}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#C9A44C] hover:text-white transition-colors"
                        >
                          Enquire on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            15. STATISTICS SECTION
           ========================================================================= */}
        <section className="cv-auto py-16 bg-[#FAF9F4] border-b border-[#E2DCCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
              
              <div className="bg-white lg:bg-transparent p-5 lg:p-0 rounded-xl lg:rounded-none border border-[#E2DCCB] lg:border-0 lg:border-r lg:border-[#E2DCCB] shadow-2xs lg:shadow-none">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#302D22] block font-normal tabular-nums">
                  ₹ 180+ Cr
                </span>
                <span className="text-[11px] sm:text-xs tracking-widest uppercase text-stone-600 mt-2 block font-medium">
                  Property Value Advised
                </span>
                <p className="text-[11px] text-stone-600 mt-1">Across Pune & Mumbai Corridors</p>
              </div>

              <div className="bg-white lg:bg-transparent p-5 lg:p-0 rounded-xl lg:rounded-none border border-[#E2DCCB] lg:border-0 lg:border-r lg:border-[#E2DCCB] shadow-2xs lg:shadow-none">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#302D22] block font-normal tabular-nums">
                  100%
                </span>
                <span className="text-[11px] sm:text-xs tracking-widest uppercase text-stone-600 mt-2 block font-medium">
                  MahaRERA & Title Verified
                </span>
                <p className="text-[11px] text-stone-600 mt-1">30-Year Legal Due Diligence</p>
              </div>

              <div className="bg-white lg:bg-transparent p-5 lg:p-0 rounded-xl lg:rounded-none border border-[#E2DCCB] lg:border-0 lg:border-r lg:border-[#E2DCCB] shadow-2xs lg:shadow-none">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#302D22] block font-normal tabular-nums">
                  10+ Years
                </span>
                <span className="text-[11px] sm:text-xs tracking-widest uppercase text-stone-600 mt-2 block font-medium">
                  Market Experience
                </span>
                <p className="text-[11px] text-stone-600 mt-1">Headquartered in Baner-Sus, Pune</p>
              </div>

              <div className="bg-white lg:bg-transparent p-5 lg:p-0 rounded-xl lg:rounded-none border border-[#E2DCCB] lg:border-0 shadow-2xs lg:shadow-none">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#302D22] block font-normal tabular-nums">
                  320+
                </span>
                <span className="text-[11px] sm:text-xs tracking-widest uppercase text-stone-600 mt-2 block font-medium">
                  Families & Investors Served
                </span>
                <p className="text-[11px] text-stone-600 mt-1">Homebuyers, NRIs & Corporates</p>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            11. WHY CHOOSE OUR COMPANY & 12. ABOUT SECTION
           ========================================================================= */}
        <section className="cv-auto py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-[#292719] border border-[#E2DCCB] p-2.5">
                <div className="grid grid-cols-2 grid-rows-2 gap-2.5 w-full h-full">
                  {SAMPLE_PROPERTIES.slice(0, 4).map((prop) => (
                    <Link
                      key={prop.id}
                      href={`/properties/${prop.slug}`}
                      className="group relative rounded-xl overflow-hidden bg-[#1F1D13] border border-[#413D28] hover:border-[#C9A44C] transition-colors"
                    >
                      {prop.images[0]?.url && (
                        <SmartPropertyImage
                          src={getOptimizedImageUrl(prop.images[0].url, 480, 75)}
                          alt={prop.title}
                          sizes="(max-width: 1024px) 50vw, 22vw"
                          containerRatio={4 / 5}
                          loading="lazy"
                          hoverZoom
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white pointer-events-none">
                        <span className="text-[10px] font-medium text-[#E5D18A] block truncate">
                          {prop.location.city}
                        </span>
                        <span className="font-serif text-xs leading-tight line-clamp-1 block">
                          {prop.title.split(' - ')[0]}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Floating quote card */}
              <div className="absolute -bottom-4 right-2 sm:bottom-4 sm:-right-4 bg-white/95 backdrop-blur-md border border-[#E2DCCB] p-5 sm:p-6 rounded-xl shadow-xl max-w-[260px] sm:max-w-xs hidden sm:block">
                <div className="flex items-center gap-1 text-[#C9A44C] mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 italic">
                  &ldquo;Signature Aura™ represents discretion, deep market intelligence, and true legal diligence.&rdquo;
                </p>
                <span className="text-[10px] text-stone-500 uppercase tracking-widest font-semibold block mt-2">
                  Verified Homebuyer · Baner, Pune
                </span>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                  Institutional Heritage & Corporate Trust
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1 leading-snug">
                  Clear Titles, Direct Pricing & MahaRERA Transparency
                </h2>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed font-light">
                Headquartered at Millennium Towers in Baner-Sus, Pune, Signature Aura Pvt. Ltd. helps homebuyers and families purchase verified 2 & 3 BHK residences (₹ 45 Lakh – ₹ 85 Lakh) with complete legal verification, direct developer pricing, and real construction updates.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#C9A44C]" />
                    <h4 className="font-medium text-sm text-[#302D22]">Forensic Title Diligence</h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Every home undergoes MahaRERA verification and 30-year title search auditing before presentation.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Key className="w-5 h-5 text-[#C9A44C]" />
                    <h4 className="font-medium text-sm text-[#302D22]">Zero Brokerage & Loan Help</h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Direct advisory pricing with assistance on home loan approvals, stamp duty, and registration.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Users2 className="w-5 h-5 text-[#C9A44C]" />
                    <h4 className="font-medium text-sm text-[#302D22]">NRI & Global Family Concierge</h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Dedicated representation for NRIs in London, Dubai, Singapore, and Silicon Valley covering repatriation, tax structuring, and tenancy.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#C9A44C]" />
                    <h4 className="font-medium text-sm text-[#302D22]">AI-Powered Precision</h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Instant property matching backed by Gemini AI, real-time inventory query, and instant WhatsApp advisor handoff.
                  </p>
                </div>

              </div>

              <div className="pt-4 flex items-center gap-4">
                <Link
                  href="/about"
                  className="bg-[#292719] hover:bg-[#C9A44C] text-white text-xs font-semibold tracking-wider uppercase px-6 py-3 rounded transition-all shadow"
                >
                  Our Leadership & Story
                </Link>
                <Link
                  href="/services"
                  className="text-xs font-semibold tracking-wider uppercase text-[#302D22] hover:text-[#706028] transition-colors"
                >
                  Explore Advisory Services →
                </Link>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            13.B FOUNDING PARTNERS & LEADERSHIP
           ========================================================================= */}
        <section className="cv-auto py-20 bg-white border-t border-[#E2DCCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                  Governing Leadership · Signature Aura Pvt. Ltd.
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                  Founding Partners & Directors
                </h2>
                <p className="text-sm text-stone-600 mt-2 max-w-xl font-light">
                  Decades of combined transactional acumen, legal title diligence, and private wealth representation across Pune and prime Indian markets.
                </p>
              </div>
              <Link
                href="/about"
                className="text-xs font-semibold tracking-wider uppercase text-[#302D22] hover:text-[#706028] flex items-center gap-1.5 transition-colors self-start sm:self-auto"
              >
                <span>Read Full Board Dossier</span>
                <ArrowRight className="w-4 h-4 text-[#C9A44C]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {FOUNDING_PARTNERS.map((partner, i) => (
                <div key={i} className="bg-[#FAF9F4] border border-[#E2DCCB] hover:border-[#C9A44C]/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between">
                  {/* Photo Space Reserved / Photo Slot */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#292719] flex items-center justify-center">
                    {partner.photo ? (
                      <Image
                        src={partner.photo}
                        alt={partner.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#363322] via-[#292719] to-[#1F1D13]">
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A44C_1px,transparent_1px)] [background-size:16px_16px]" />
                        
                        <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#C9A44C]/25 via-[#C9A44C]/10 to-transparent border-2 border-[#C9A44C]/80 flex items-center justify-center shadow-xl mb-4 group-hover:border-[#C9A44C] group-hover:scale-105 transition-all">
                          <span className="font-serif text-2xl sm:text-3xl font-medium tracking-widest text-[#E5D18A]">
                            {partner.initials}
                          </span>
                        </div>

                        <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A44C]/20 border border-[#C9A44C]/45 text-[#E5D18A] text-[10px] uppercase font-semibold tracking-wider">
                          <Camera className="w-3 h-3 text-[#C9A44C]" />
                          <span>Photo Space Reserved</span>
                        </div>

                        <span className="relative z-10 text-[9px] text-stone-400 uppercase tracking-widest mt-2">
                          Partner Portrait (4:5)
                        </span>
                      </div>
                    )}

                    <div className="absolute top-3 left-3 z-10 bg-[#292719]/85 backdrop-blur-xs text-[#C9A44C] text-[10px] font-semibold px-2.5 py-1 rounded border border-[#C9A44C]/45 tracking-wider uppercase">
                      Partner & Director
                    </div>
                  </div>

                  {/* Partner Details */}
                  <div className="p-5 flex flex-col">
                    <span className="text-[10px] font-semibold tracking-widest text-[#C9A44C] uppercase block mb-1">
                      {partner.market}
                    </span>
                    <h3 className="font-serif text-xl text-[#302D22] font-medium leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 font-medium">
                      Partner & Director
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            14. TESTIMONIALS SECTION
           ========================================================================= */}
        <section className="cv-auto py-20 bg-[#F1EDE2] border-t border-[#E2DCCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                Client Accolades
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                Trusted by Homebuyers & Investors
              </h2>
              <p className="text-sm text-stone-600 mt-2">
                Transparent documentation, clear titles, and personal guidance across every residential and commercial purchase.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SAMPLE_TESTIMONIALS.slice(0, 3).map((test) => (
                <div 
                  key={test.id}
                  className="bg-white p-8 rounded-xl border border-[#E2DCCB] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#C9A44C] mb-4">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-stone-700 text-sm leading-relaxed italic">
                      &ldquo;{test.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E2DCCB]">
                    <h4 className="font-semibold text-sm text-[#302D22]">{test.clientName}</h4>
                    <p className="text-xs text-stone-500 mt-0.5">{test.designation}</p>
                    {test.propertyPurchased && (
                      <p className="text-[11px] text-[#C9A44C] font-medium mt-1">
                        {test.propertyPurchased}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            16. CALL-TO-ACTION & 17. CONTACT SECTION
           ========================================================================= */}
        <section className="cv-auto py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#292719] text-white rounded-2xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
              
              {/* Background architectural glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A44C]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                
                {/* Left Content */}
                <div className="lg:col-span-6 space-y-4">
                  <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                    Connect With Our Advisory Desk
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
                    Begin Your Real Estate Journey With Total Confidence
                  </h2>
                  <p className="text-sm text-stone-300 leading-relaxed font-light">
                    Whether buying your primary family home in Pune (Baner-Sus), investing in Nashik’s Gangapur Road, or booking a high-rise residence in Panvel (Mumbai), our Senior Partners are at your disposal.
                  </p>

                  <div className="pt-4 flex flex-wrap gap-4 text-xs">
                    <a
                      href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                      className="inline-flex items-center gap-2 bg-[#C9A44C] hover:bg-[#706028] text-[#302D22] hover:text-[#FAF9F4] font-semibold px-5 py-3 rounded tracking-wider uppercase transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{BUSINESS_CONFIG.phoneNumber}</span>
                    </a>

                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-5 py-3 rounded tracking-wider uppercase transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Concierge</span>
                    </a>
                  </div>
                </div>

                {/* Right Form */}
                <div className="lg:col-span-6 bg-white text-[#302D22] p-6 sm:p-8 rounded-xl shadow-lg border border-stone-200">
                  <h3 className="font-serif text-xl text-[#302D22] mb-1">
                    Direct Inquiry & Callback
                  </h3>
                  <p className="text-xs text-stone-600 mb-5">
                    Submit your requirements for a confidential response within 2 hours.
                  </p>

                  {contactSuccess ? (
                    <div className="py-6 text-center space-y-3 animate-in fade-in">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                      <h4 className="font-serif text-lg text-[#302D22]">Inquiry Dispatched</h4>
                      <p className="text-xs text-stone-600">
                        Redirecting you directly to our WhatsApp Advisory Concierge...
                      </p>
                      {redirectWhatsAppUrl && (
                        <a
                          href={redirectWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20ba5a] transition-all shadow-sm"
                        >
                          <MessageSquare className="w-4 h-4" />
                          Open WhatsApp Now
                        </a>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleHomeContactSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={homeContact.name}
                          onChange={(e) => setHomeContact({ ...homeContact, name: e.target.value })}
                          suppressHydrationWarning
                          className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-stone-700 mb-1">
                            Contact Phone (+91) *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 88056 21111"
                            value={homeContact.phone}
                            onChange={(e) => setHomeContact({ ...homeContact, phone: e.target.value })}
                            suppressHydrationWarning
                            className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-stone-700 mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="name@domain.com"
                            value={homeContact.email}
                            onChange={(e) => setHomeContact({ ...homeContact, email: e.target.value })}
                            suppressHydrationWarning
                            className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          Interest Area
                        </label>
                        <select
                          value={homeContact.service}
                          onChange={(e) => setHomeContact({ ...homeContact, service: e.target.value })}
                          className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                        >
                          <option value="2 BHK Residence (₹45L – ₹85L)">2 BHK Residence (₹45L – ₹85L)</option>
                          <option value="3 BHK Residence (₹52L – ₹68L)">3 BHK Residence (₹52L – ₹68L)</option>
                          <option value="Ready-to-Move Home (Nashik / Panvel)">Ready-to-Move Home (Nashik / Panvel)</option>
                          <option value="Under-Construction Home (Pune / New Panvel)">Under-Construction Home (Pune / New Panvel)</option>
                          <option value="Home Loan & Cost Sheet Assistance">Home Loan & Cost Sheet Assistance</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-700 mb-1">
                          Message / Requirements
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Preferred locations, budget, or timelines..."
                          value={homeContact.message}
                          onChange={(e) => setHomeContact({ ...homeContact, message: e.target.value })}
                          className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#C9A44C] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#292719] hover:bg-[#C9A44C] text-white disabled:opacity-50 text-xs font-semibold tracking-wider uppercase py-3 rounded transition-all flex items-center justify-center gap-2 shadow"
                      >
                        {isSubmitting ? 'Registering...' : 'Submit Advisory Request'}
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      {/* 18. Professional Footer */}
      <Footer />

      {/* Side-by-side comparison bar & modal */}
      <CompareDrawer properties={SAMPLE_PROPERTIES} />

      {/* Critical: 4. Floating Contact System (WhatsApp, Phone, Callback Modal, AI Chatbot) */}
      <FloatingContactSystem />

    </div>
  );
}
