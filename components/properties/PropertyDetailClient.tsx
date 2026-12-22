'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  ShieldCheck, 
  Calendar, 
  Phone, 
  MessageSquare, 
  Check, 
  Layers, 
  Sparkles, 
  Share2, 
  Maximize,
  CheckCircle2,
  Send,
  ChevronLeft,
  ChevronRight,
  X,
  Scale,
  Calculator,
  ImageIcon
} from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactSystem from '@/components/floating/FloatingContactSystem';
import PropertyCard from '@/components/properties/PropertyCard';
import CostCalculator from '@/components/properties/CostCalculator';
import CompareDrawer from '@/components/properties/CompareDrawer';
import SharePageButton from '@/components/common/SharePageButton';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';
import { SAMPLE_PROPERTIES } from '@/lib/data/sample-data';
import {
  calculateHomePurchaseCost,
  formatIndianCurrency,
  inferCityKey,
  inferIsReadyToMove,
} from '@/lib/calculators';
import {
  MAX_COMPARE_ITEMS,
  getCompareSnapshot,
  subscribeCompare,
  toggleComparePropertyId,
} from '@/lib/compare-storage';

const SiteVisitModal = dynamic(
  () => import('@/components/properties/SiteVisitModal'),
  { ssr: false }
);
import { getWhatsAppLink, createWhatsAppRedirectUrl, redirectToWhatsApp } from '@/lib/config';
import { Property } from '@/types/real-estate';
import { createStoredLead, validateGenuineContact } from '@/lib/client-storage';

const getInitials = (name?: string) => {
  if (!name) return 'SA';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
};

const PARTNER_PHOTOS: Record<string, string> = {
  'rakesh desale patil': '/assets/aistudio/Rakesh_Desale_Patil_544a95af.png',
  'uma bhandwalkar': '/assets/aistudio/Uma_Bhandwalkar_abfb2459.png',
  'akshay bhote': '/assets/aistudio/Akshay_Bhote_6f7abe9a.png',
  'rama bhote': '/assets/aistudio/Rama_Bhote_553cdb9d.png',
};

const resolvePartnerPhoto = (name?: string, fallbackPhoto?: string) => {
  if (fallbackPhoto && fallbackPhoto.trim().length > 0) return fallbackPhoto;
  if (!name) return '';
  return PARTNER_PHOTOS[name.trim().toLowerCase()] || '';
};

export default function PropertyDetailClient({ 
  slug, 
  initialProperty 
}: { 
  slug: string; 
  initialProperty?: Property;
}) {
  const property = initialProperty || SAMPLE_PROPERTIES.find(p => p.slug === slug);

  if (!property) {
    notFound();
  }

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const [compareLimitMsg, setCompareLimitMsg] = useState(false);

  const compareRaw = React.useSyncExternalStore(subscribeCompare, getCompareSnapshot, () => '[]');
  const isCompared = React.useMemo(() => {
    try {
      return JSON.parse(compareRaw).includes(property.id);
    } catch {
      return false;
    }
  }, [compareRaw, property.id]);

  const handleToggleCompare = () => {
    const res = toggleComparePropertyId(property.id);
    if (res.limitReached) {
      setCompareLimitMsg(true);
      setTimeout(() => setCompareLimitMsg(false), 2200);
    }
  };

  const quickEmi = calculateHomePurchaseCost({
    propertyPrice: property.price,
    downPaymentPct: 20,
    annualInterestRate: 8.65,
    tenureYears: 20,
    cityKey: inferCityKey(property.location.city),
    isFemaleBuyer: false,
    isReadyToMove: inferIsReadyToMove(property.availability),
  });

  const handlePrevImage = useCallback(() => {
    setActiveImageIndex(prev => (prev === 0 ? property.images.length - 1 : prev - 1));
  }, [property.images.length]);

  const handleNextImage = useCallback(() => {
    setActiveImageIndex(prev => (prev === property.images.length - 1 ? 0 : prev + 1));
  }, [property.images.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      else if (e.key === 'ArrowLeft') handlePrevImage();
      else if (e.key === 'ArrowRight') handleNextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, handlePrevImage, handleNextImage]);

  // Enquiry form state
  const [enquiryForm, setEnquiryForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredVisitDate: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [redirectWhatsAppUrl, setRedirectWhatsAppUrl] = useState('');
  const [enquiryError, setEnquiryError] = useState('');

  const similar = SAMPLE_PROPERTIES.filter(p => 
    p.id !== property.id && 
    p.isPublished && 
    (p.location.city === property.location.city || p.category === property.category || p.listingType === property.listingType)
  ).slice(0, 3);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryError('');

    const check = validateGenuineContact(enquiryForm);
    if (!check.valid) {
      setEnquiryError(check.error || 'Please enter a valid name, phone, and email.');
      return;
    }

    setIsSubmitting(true);

    try {
      createStoredLead({
        ...enquiryForm,
        leadSource: 'property_enquiry',
        propertyId: property.id,
        propertyTitle: property.title,
        preferredLocation: `${property.location.locality}, ${property.location.city}`,
        budget: property.priceDisplay
      });

      const waUrl = createWhatsAppRedirectUrl({
        title: `PROPERTY INQUIRY: ${property.title}`,
        fullName: enquiryForm.fullName,
        phone: enquiryForm.phone,
        email: enquiryForm.email,
        interest: `${property.title} (${property.priceDisplay})`,
        location: `${property.location.locality}, ${property.location.city}`,
        budget: property.priceDisplay,
        preferredDate: enquiryForm.preferredVisitDate,
        notes: enquiryForm.message || `Please share full floor plans, pricing breakup, and arrange viewing for ${property.title}.`,
        origin: `Property Listing: ${property.title}`
      });

      setRedirectWhatsAppUrl(waUrl);
      setEnquirySuccess(true);
      redirectToWhatsApp(waUrl);
    } catch {
      setEnquiryError('Could not record enquiry. Please connect via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDirectHref = getWhatsAppLink(
    undefined, 
    property.title, 
    `/properties/${property.slug}`
  );

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col selection:bg-[#C9A44C]/20">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 md:py-8 w-full">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-6 text-xs text-stone-500">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 max-w-[calc(100%-90px)] sm:max-w-none">
            <Link href="/" className="hover:text-stone-900 transition-colors shrink-0">Home</Link>
            <span aria-hidden="true" className="shrink-0">/</span>
            <Link href="/properties" className="hover:text-stone-900 transition-colors shrink-0">Properties</Link>
            <span aria-hidden="true" className="shrink-0">/</span>
            <span className="text-[#302D22] font-medium truncate">{property.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleCompare}
              aria-pressed={isCompared}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors min-h-[36px] whitespace-nowrap ${
                isCompared
                  ? 'bg-[#F1EDE2] border-[#C9A44C] text-[#292719]'
                  : 'bg-white border-[#E2DCCB] text-[#302D22] hover:border-[#C9A44C]'
              }`}
            >
              {isCompared ? <Check className="w-3.5 h-3.5 text-[#706028]" /> : <Scale className="w-3.5 h-3.5 text-[#C9A44C]" />}
              <span>{compareLimitMsg ? `Max ${MAX_COMPARE_ITEMS}` : isCompared ? 'Compared' : 'Compare'}</span>
            </button>

            <SharePageButton
              title={property.title}
              text={`Explore ${property.title} at ${property.location.locality}, ${property.location.city} with Signature Aura Developers`}
              buttonLabel="Share"
              variant="luxury"
              size="sm"
            />
          </div>
        </div>

        {/* 1. Large Image Gallery */}
        <section className="mb-10">
          {property.images.length > 0 ? (
            <div 
              onClick={() => setIsLightboxOpen(true)}
              className="group relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[580px] w-full rounded-2xl overflow-hidden bg-[#292719] shadow-2xl border border-stone-800 cursor-zoom-in"
            >
              <SmartPropertyImage
                src={property.images[activeImageIndex]?.url || property.images[0]?.url}
                alt={property.title}
                sizes="(max-width: 1280px) 100vw, 1280px"
                containerRatio={16 / 9}
                priority
                quality={85}
                hoverZoom
              />
              
              {/* Ambient vignette (bottom edge only so full image remains bright & clear) */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />

              {/* Caption Overlay */}
              <div className="absolute bottom-5 left-5 bg-[#292719]/85 backdrop-blur-md text-white text-xs px-4 py-2 rounded border border-white/10 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A44C]" />
                <span>{property.images[activeImageIndex]?.caption || property.title}</span>
              </div>

              {/* Badges on Gallery */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-[#292719]/90 text-white text-xs px-3 py-1.5 rounded font-medium backdrop-blur-md border border-white/10">
                  {property.availability}
                </span>
                {property.isReraApproved && (
                  <span className="bg-[#C9A44C] text-[#292719] font-semibold text-xs px-3 py-1.5 rounded shadow-md">
                    MahaRERA Verified
                  </span>
                )}
              </div>

              {/* Previous / Next Navigation Arrows (when multiple images) */}
              {property.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    aria-label="Previous property photo"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#292719]/80 hover:bg-[#C9A44C] text-white hover:text-[#292719] border border-white/20 flex items-center justify-center shadow-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    aria-label="Next property photo"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#292719]/80 hover:bg-[#C9A44C] text-white hover:text-[#292719] border border-white/20 flex items-center justify-center shadow-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Expand / View All Photos Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
                className="absolute bottom-5 right-5 bg-[#292719]/90 hover:bg-[#C9A44C] hover:text-stone-950 text-white text-xs font-semibold px-4 py-2 rounded-lg backdrop-blur-md border border-white/15 flex items-center gap-2 transition-all shadow-xl group-hover:border-[#C9A44C]"
              >
                <Maximize className="w-3.5 h-3.5" />
                <span>Full Screen Gallery ({property.images.length})</span>
              </button>
            </div>
          ) : (
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[580px] w-full rounded-2xl overflow-hidden bg-[#F1EDE2] border border-[#E2DCCB] flex flex-col items-center justify-center p-6 text-center">
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-[#292719]/90 text-white text-xs px-3 py-1.5 rounded font-medium">
                  {property.availability}
                </span>
                {property.isReraApproved && (
                  <span className="bg-[#C9A44C] text-[#292719] font-semibold text-xs px-3 py-1.5 rounded shadow-sm">
                    MahaRERA Verified
                  </span>
                )}
              </div>
              <div className="w-16 h-16 rounded-full bg-white border border-[#E2DCCB] flex items-center justify-center mb-3">
                <ImageIcon className="w-7 h-7 text-[#C9A44C]" />
              </div>
              <p className="font-serif text-xl text-[#302D22]">{property.title}</p>
              <p className="text-xs text-[#777263] mt-1 uppercase tracking-widest">
                Property photos coming soon
              </p>
            </div>
          )}

          {/* Thumbnail Strip */}
          {property.images.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-thin">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-28 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 bg-[#292719] transition-all ${
                    activeImageIndex === idx ? 'border-[#C9A44C] ring-2 ring-[#C9A44C]/40 scale-102 shadow-md' : 'border-stone-200 opacity-75 hover:opacity-100 hover:border-stone-400'
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.caption || `Thumbnail ${idx + 1}`}
                    fill
                    sizes="112px"
                    className="object-contain object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-1 right-1 bg-black/75 text-[10px] text-white px-1 rounded">
                    {idx + 1}
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Main Content & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Details, Specs, Amenities, Location (8 Cols) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* 2 & 3. Header & Price Block */}
            <div className="border-b border-[#E2DCCB] pb-6">
              <div className="flex items-center gap-2 text-xs text-[#777263] mb-2">
                <span>{property.propertyType}</span>
                <span aria-hidden="true">·</span>
                <span>ID: {property.id}</span>
                {property.reraNumber && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C9A44C] font-mono">RERA: {property.reraNumber}</span>
                  </>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#302D22] leading-tight">
                {property.title}
              </h1>

              <div className="flex items-center gap-1.5 text-[#777263] mt-2 text-sm">
                <MapPin className="w-4 h-4 text-[#C9A44C] flex-shrink-0" />
                <span>{property.location.address}</span>
              </div>

              {/* Price Callout */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2DCCB]">
                <div>
                  <span className="text-xs text-stone-500 uppercase tracking-wider block">Starting Price</span>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-serif text-3xl sm:text-4xl text-[#302D22] font-normal tabular-nums">
                      {property.priceDisplay}
                    </span>
                    {property.pricePerSqFt > 0 && (
                      <span className="text-xs text-[#777263] tabular-nums">
                        ₹ {property.pricePerSqFt.toLocaleString('en-IN')} / sq.ft.
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href="#property-emi-calculator"
                  className="inline-flex items-center gap-2 bg-[#F1EDE2] hover:bg-[#E2DCCB] border border-[#E2DCCB] text-[#292719] px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors min-h-[42px]"
                >
                  <Calculator className="w-4 h-4 text-[#706028]" />
                  <span className="tabular-nums">
                    EMI est. <strong>{formatIndianCurrency(quickEmi.monthlyEmi)}/mo</strong>
                  </span>
                </a>
              </div>
            </div>

            {/* Key Specifications Grid */}
            <section className="bg-white border border-[#E2DCCB] rounded-xl p-6 shadow-xs">
              <h2 className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase mb-4">
                Architectural Specifications
              </h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs text-[#302D22]">
                <div className="space-y-1">
                  <span className="text-stone-500 block">Bedrooms</span>
                  <div className="flex items-center gap-1.5 font-medium text-sm">
                    <Bed className="w-4 h-4 text-[#C9A44C]" />
                    <span>{property.bedrooms > 0 ? `${property.bedrooms} Ensuite` : 'Open Plan'}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Bathrooms</span>
                  <div className="flex items-center gap-1.5 font-medium text-sm">
                    <Bath className="w-4 h-4 text-[#C9A44C]" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Carpet Area</span>
                  <div className="flex items-center gap-1.5 font-medium text-sm">
                    <Maximize2 className="w-4 h-4 text-[#C9A44C]" />
                    <span>{property.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft.</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Super Built-Up</span>
                  <div className="flex items-center gap-1.5 font-medium text-sm">
                    <Layers className="w-4 h-4 text-[#C9A44C]" />
                    <span>{property.superAreaSqFt.toLocaleString('en-IN')} sq.ft.</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Floor Position</span>
                  <span className="font-medium text-sm block">
                    Floor {property.floor} of {property.totalFloors}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Furnishing</span>
                  <span className="font-medium text-sm block">{property.furnishing}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Dedicated Parking</span>
                  <span className="font-medium text-sm block">{property.parking}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-stone-500 block">Property Age</span>
                  <span className="font-medium text-sm block">{property.propertyAge}</span>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-[#302D22]">
                Property Overview
              </h2>
              <div className="text-sm text-stone-700 leading-relaxed space-y-3 font-light">
                <p>{property.description}</p>
                <p>
                  Every detail has been curated to meet international standards of acoustic silence, thermal comfort, and privacy. The property enjoys double height ceilings, floor-to-ceiling soundproof glazing, and state-of-the-art climate control.
                </p>
              </div>

              {/* Highlights bullets */}
              {property.highlightFeatures && (
                <div className="pt-2 space-y-2">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-900">
                    Key Distinctions
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                    {property.highlightFeatures.map((hf, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#C9A44C] flex-shrink-0 mt-0.5" />
                        <span>{hf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Amenities */}
            <section className="bg-white border border-[#E2DCCB] rounded-xl p-6 shadow-xs space-y-4">
              <h2 className="font-serif text-2xl text-[#302D22]">
                Curated Amenities & Facilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-stone-800 p-2.5 bg-[#FAF9F4] border border-[#E2DCCB] rounded">
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A44C] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Pre-filled EMI, Stamp Duty & Cost Breakdown */}
            <CostCalculator
              id="property-emi-calculator"
              initialPrice={property.price}
              initialCity={property.location.city}
              initialAvailability={property.availability}
              propertyTitle={property.title}
              compact
            />

            {/* Google Maps Location & Nearby Facilities */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-[#302D22]">
                Location & Neighbourhood
              </h2>
              <p className="text-xs text-[#777263]">
                Situated in {property.location.locality}, {property.location.city}. Landmark: {property.location.landmark || 'Prime Urban Enclave'}.
              </p>

              {/* Interactive Map Card */}
              <div className="relative aspect-[16/7] w-full rounded-xl overflow-hidden bg-stone-200 border border-[#E2DCCB] flex items-center justify-center">
                <iframe
                  title="Property Location Map"
                  src={`https://maps.google.com/maps?q=${property.location.lat},${property.location.lng}&z=14&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Nearby Facilities */}
              {property.nearbyFacilities && property.nearbyFacilities.length > 0 && (
                <div className="pt-4 space-y-2">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-900">
                    Proximity & Connectivity
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    {property.nearbyFacilities.map((fac, i) => (
                      <div key={i} className="p-3 bg-white border border-[#E2DCCB] rounded">
                        <span className="text-[11px] text-stone-500 block capitalize">{fac.type}</span>
                        <span className="font-medium text-stone-900 block truncate mt-0.5">{fac.name}</span>
                        <span className="text-[10px] text-[#C9A44C] font-medium block mt-1">{fac.distance} away</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Assigned Partner Profile */}
            <section className="bg-white border border-[#E2DCCB] rounded-xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#292719] flex-shrink-0 border-2 border-[#C9A44C]/60 shadow-sm flex items-center justify-center">
                  {resolvePartnerPhoto(property.agent.name, property.agent.photo) ? (
                    <Image
                      src={resolvePartnerPhoto(property.agent.name, property.agent.photo)}
                      alt={property.agent.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="font-serif text-lg font-medium text-[#E5D18A] tracking-wider">
                      {getInitials(property.agent.name)}
                    </span>
                  )}
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-wider text-[#C9A44C] uppercase block">
                    Listing Partner
                  </span>
                  <h3 className="font-serif text-lg text-[#302D22]">{property.agent.name}</h3>
                  <p className="text-xs text-stone-500">{property.agent.title} · {property.agent.experienceYears} Years Exp.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-[#292719] hover:bg-[#C9A44C] text-white text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Partner</span>
                </a>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </section>

          </div>

          {/* Right Column: Sticky Lead Capture & Schedule Visit Widget (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 bg-white border border-[#E2DCCB] rounded-xl p-6 shadow-lg space-y-6">
              
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                  Advisory Dossier
                </span>
                <h3 className="font-serif text-xl text-[#302D22] mt-1">
                  Enquire on this Residence
                </h3>
                <p className="text-xs text-[#777263] mt-1">
                  Receive detailed floor plans, pricing breakdowns, and title audit reports.
                </p>
              </div>

              {/* Direct Fast Actions */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsSiteVisitOpen(true)}
                  className="bg-[#292719] hover:bg-[#C9A44C] text-white font-medium py-2.5 px-3 rounded flex items-center justify-center gap-1.5 transition-all text-center"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C9A44C]" />
                  <span>Schedule Visit</span>
                </button>

                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-3 rounded flex items-center justify-center gap-1.5 transition-all text-center"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Now</span>
                </a>
              </div>

              {/* Enquiry Form */}
              {enquirySuccess ? (
                <div className="py-6 text-center space-y-3 bg-emerald-50 rounded-lg p-4 border border-emerald-200 animate-in fade-in">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-base text-[#302D22]">Inquiry Dispatched</h4>
                  <p className="text-xs text-[#777263]">
                    Redirecting you to our Senior Property Consultant on WhatsApp...
                  </p>
                  {redirectWhatsAppUrl && (
                    <a
                      href={redirectWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold py-2.5 px-3 rounded-lg shadow-xs transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Open WhatsApp Now
                    </a>
                  )}
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-3.5 pt-2 border-t border-[#E2DCCB]">
                  {enquiryError && (
                    <div className="p-2.5 bg-red-50 text-red-700 text-xs rounded border border-red-200">
                      {enquiryError}
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-semibold text-[#777263] uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={enquiryForm.fullName}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, fullName: e.target.value })}
                      suppressHydrationWarning
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#706028] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#777263] uppercase mb-1">
                      Phone Number (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 88056 21111"
                      value={enquiryForm.phone}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                      suppressHydrationWarning
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#706028] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#777263] uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={enquiryForm.email}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                      suppressHydrationWarning
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#706028] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#777263] uppercase mb-1">
                      Preferred Viewing Date
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={enquiryForm.preferredVisitDate}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, preferredVisitDate: e.target.value })}
                      suppressHydrationWarning
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#706028] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#777263] uppercase mb-1">
                      Specific Inquiries
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Request floor plan, maintenance charges, payment schedule..."
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                      className="w-full bg-[#FAF9F4] border border-[#E2DCCB] focus:border-[#706028] focus:outline-none px-3 py-2 rounded text-base sm:text-xs text-[#302D22]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#292719] hover:bg-[#C9A44C] text-white disabled:opacity-50 text-xs font-semibold tracking-wider uppercase py-3 rounded transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    {isSubmitting ? 'Registering...' : 'Submit Inquiry'}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}

              <div className="pt-2 text-center text-[11px] text-stone-500">
                <p>Strict non-disclosure protocol observed. RERA registered consultant.</p>
              </div>

            </div>
          </div>

        </div>

        {/* Similar Properties Section */}
        {similar.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#E2DCCB]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase">
                  Curated Recommendations
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#302D22] mt-1">
                  Similar Benchmark Properties
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs font-semibold uppercase tracking-wider text-[#302D22] hover:text-[#C9A44C] transition-colors"
              >
                View Full Collection →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {similar.map(p => (
                <PropertyCard key={p.id} property={p} viewMode="grid" />
              ))}
            </div>
          </section>
        )}

      </main>

      <Footer />
      <CompareDrawer
        properties={SAMPLE_PROPERTIES}
        bottomOffsetClass="bottom-[76px] md:bottom-5"
      />
      <FloatingContactSystem hideMobileStack />

      {/* Mobile Sticky Conversion Action Bar (<= 10% viewport height, clean single row) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2DCCB] px-3 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-12 gap-2 items-center">
          <a
            href={`tel:${property.agent.phone}`}
            aria-label="Call property advisor"
            className="col-span-3 min-h-[46px] rounded-xl border border-[#E2DCCB] bg-[#FAF9F4] text-[#292719] text-xs font-semibold flex items-center justify-center gap-1"
          >
            <Phone className="w-4 h-4 text-[#706028]" />
            <span>Call</span>
          </a>
          <a
            href={whatsappDirectHref}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-4 min-h-[46px] rounded-xl bg-[#25D366] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setIsSiteVisitOpen(true)}
            className="col-span-5 min-h-[46px] rounded-xl bg-[#292719] text-[#FAF9F4] text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-4 h-4 text-[#E5D18A]" />
            <span>Book Visit</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Interactive Lightbox Modal */}
      {isLightboxOpen && property.images.length > 0 && (
        <div 
          className="fixed inset-0 z-50 bg-[#292719]/95 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 h-[100dvh] pb-safe animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-3 text-white border-b border-stone-800 pb-3 shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <span className="font-serif text-sm sm:text-base md:text-lg text-white font-medium truncate">
                {property.title}
              </span>
              <span className="text-xs bg-stone-800 text-[#C9A44C] font-mono px-2.5 py-0.5 sm:py-1 rounded-full border border-stone-700 shrink-0 whitespace-nowrap">
                {activeImageIndex + 1} / {property.images.length}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsLightboxOpen(false);
                  setIsSiteVisitOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A44C] hover:bg-[#C9A44C] text-stone-950 text-xs font-semibold rounded transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Viewing</span>
              </button>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors shrink-0"
                aria-label="Close fullscreen gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div className="relative flex-1 flex items-center justify-center my-2 sm:my-4 overflow-hidden w-full">
            {/* Left Nav Button (only when multiple images) */}
            {property.images.length > 1 && (
              <button
                type="button"
                onClick={handlePrevImage}
                className="absolute left-2 sm:left-6 z-10 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-[#C9A44C] hover:text-stone-950 text-white backdrop-blur-md transition-all border border-white/10 shadow-xl"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            {/* Current Image Container */}
            <div className="relative w-full h-full max-w-5xl max-h-[75vh] flex items-center justify-center">
              <Image
                src={property.images[activeImageIndex]?.url || property.images[0]?.url}
                alt={property.images[activeImageIndex]?.caption || property.title}
                fill
                priority
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Nav Button (only when multiple images) */}
            {property.images.length > 1 && (
              <button
                type="button"
                onClick={handleNextImage}
                className="absolute right-2 sm:right-6 z-10 p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-[#C9A44C] hover:text-stone-950 text-white backdrop-blur-md transition-all border border-white/10 shadow-xl"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Bottom Bar: Caption and Thumbnails */}
          <div className="border-t border-stone-800 pt-2.5 sm:pt-3 shrink-0">
            <div className="text-center text-xs text-stone-400 mb-2 sm:mb-3 flex items-center justify-center gap-2 px-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A44C] shrink-0" />
              <span className="text-stone-200 font-medium truncate max-w-xs sm:max-w-md">
                {property.images[activeImageIndex]?.caption || property.title}
              </span>
              <span className="text-stone-500 hidden sm:inline">· Press Esc to exit or use arrow keys</span>
            </div>

            {property.images.length > 1 && (
              <div className="flex gap-2 justify-center overflow-x-auto pb-1 max-w-4xl mx-auto scrollbar-thin px-2">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-14 sm:w-16 h-10 sm:h-12 rounded overflow-hidden flex-shrink-0 border-2 bg-[#292719] transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#C9A44C] scale-105 opacity-100 ring-2 ring-[#C9A44C]/50'
                        : 'border-stone-800 opacity-60 hover:opacity-90'
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.caption || `Thumbnail ${idx + 1}`}
                      fill
                      sizes="64px"
                      className="object-contain object-center"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dedicated Site Visit Modal (loaded on demand) */}
      {isSiteVisitOpen && (
        <SiteVisitModal
          isOpen={isSiteVisitOpen}
          onClose={() => setIsSiteVisitOpen(false)}
          property={property}
        />
      )}
    </div>
  );
}
