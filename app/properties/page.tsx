'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Building, 
  MapPin, 
  Search, 
  SlidersHorizontal, 
  RotateCcw,
  Heart,
  ShieldCheck,
  Building2,
  Sparkles,
  Trash2,
  Bookmark,
  CheckCircle2,
  HardHat,
  X,
  ChevronLeft,
  ChevronRight,
  Expand
} from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactSystem from '@/components/floating/FloatingContactSystem';
import PropertyCard from '@/components/properties/PropertyCard';
import PropertyFilters, { FilterState, LUXURY_AMENITIES } from '@/components/properties/PropertyFilters';
import { SAMPLE_PROPERTIES } from '@/lib/data/sample-data';
import { Property } from '@/types/real-estate';

interface ConstructionPhoto {
  id: string;
  url: string;
  title: string;
  stage: string;
  location: 'Pune' | 'Panvel, Mumbai' | 'Nashik';
  siteName: string;
}

const CONSTRUCTION_GALLERY: ConstructionPhoto[] = [
  {
    id: 'con-1',
    url: '/assets/aistudio/Under-Construction_Residential_Building_03baacab.jpeg',
    title: 'Multi-Storey RCC Superstructure & Scaffolding',
    stage: 'RCC Superstructure',
    location: 'Pune',
    siteName: 'Baner-Sus, Pune'
  },
  {
    id: 'con-2',
    url: '/assets/aistudio/IMG-20261116-WA0067_7b815992.jpg',
    title: 'Active Tower Construction with Safety Netting & Crane',
    stage: 'Tower Elevation',
    location: 'Pune',
    siteName: 'Sus-Balewadi, Pune'
  },
  {
    id: 'con-3',
    url: '/assets/aistudio/IMG-20261116-WA0014_78fd81ee.jpg',
    title: 'High-Rise Wing RCC Slab Casting & Tower Crane',
    stage: 'High-Rise Casting',
    location: 'Panvel, Mumbai',
    siteName: 'New Panvel, Mumbai'
  },
  {
    id: 'con-4',
    url: '/assets/aistudio/lJXkgFsTot5Gz6J1N5znEaXgWoJU_Z2qxXqvOJwSG_HIcgsngImunx6rv_URMrxbZxYqSBTzeMzdRPza3rdSKjQaO_PtISE-KuBcZGiQosR-JFCDTvrx_qkldgJIHSf8SZnQXX5vGmA6lBP1yZu8chtzrn6vA4udlW-pYvK7e3B5-McTU1Jfrhlo6De7R0Bt_86163b9b.jpeg',
    title: 'Tower Crane Concrete Bucket Hoisting & Upper Slab Pour',
    stage: 'Concrete Pouring',
    location: 'Panvel, Mumbai',
    siteName: 'Panvel Expressway, Mumbai'
  },
  {
    id: 'con-5',
    url: '/assets/aistudio/Exterior_Plastering___Building_Structure_1a3b7057.jpeg',
    title: 'Twin Wing Exterior Plastering & Architectural Primer',
    stage: 'Exterior Finishing',
    location: 'Pune',
    siteName: 'Baner-Sus, Pune'
  },
  {
    id: 'con-6',
    url: '/assets/aistudio/RCC_Steel_Reinforcement_Workers_9f02dc24.jpeg',
    title: 'Mivan Formwork & High-Grade TMT Steel Reinforcement',
    stage: 'Steel & Formwork',
    location: 'Pune',
    siteName: 'Sus-Balewadi, Pune'
  },
  {
    id: 'con-7',
    url: '/assets/aistudio/RCC_Slab_Reinforcement___Electrical_Conduits_e0eb8e67.jpeg',
    title: 'RCC Deck Rebar Mesh & Concealed Electrical Conduits',
    stage: 'Slab & Conduits',
    location: 'Panvel, Mumbai',
    siteName: 'New Panvel, Mumbai'
  },
  {
    id: 'con-8',
    url: '/assets/aistudio/Civil_Engineer___Site_Inspection_aaea9e8b.jpeg',
    title: 'Senior Civil Engineer On-Site Structural Quality Audit',
    stage: 'Quality Audit',
    location: 'Nashik',
    siteName: 'Gangapur Road, Nashik'
  },
  {
    id: 'con-9',
    url: '/assets/aistudio/Indian_Workers___Brick_Masonry_7ecf27e6.jpeg',
    title: 'Precision Red Clay Brick Masonry & Partition Walls',
    stage: 'Brick Masonry',
    location: 'Nashik',
    siteName: 'Gangapur Road, Nashik'
  },
  {
    id: 'con-10',
    url: '/assets/aistudio/Scaffolding___Exterior_Plastering_5cc96a00.jpeg',
    title: 'Double-Coat Waterproof Exterior Plastering & Balconies',
    stage: 'Waterproof Plaster',
    location: 'Nashik',
    siteName: 'Gangapur Road, Nashik'
  },
  {
    id: 'con-11',
    url: '/assets/aistudio/Electrical_Conduit_Installation_a884ec25.jpeg',
    title: 'Concealed FRLS Electrical Conduit & Ceiling Piping',
    stage: 'MEP & Electrical',
    location: 'Pune',
    siteName: 'Baner-Sus, Pune'
  },
  {
    id: 'con-12',
    url: '/assets/aistudio/Plumbing___MEP_Installation_dc3058f5.jpeg',
    title: 'Internal Wall Grooving & Concealed Plumbing Alignment',
    stage: 'Plumbing & MEP',
    location: 'Panvel, Mumbai',
    siteName: 'Panvel Expressway, Mumbai'
  }
];

function getSavedSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  return localStorage.getItem('aura_saved_properties') || '[]';
}

function subscribeSaved(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener('aura_favorites_updated', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('aura_favorites_updated', callback);
  };
}

function PropertiesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialListingType = (searchParams.get('listingType') as any) || 'all';
  const initialCategory = searchParams.get('category') || undefined;
  const initialCity = searchParams.get('city') || 'All Cities';
  const initialType = searchParams.get('propertyType') || 'All Types';
  const initialQuery = searchParams.get('q') || '';
  const initialIsSaved = searchParams.get('filter') === 'saved';

  const [properties] = useState<Property[]>(SAMPLE_PROPERTIES);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>(initialIsSaved ? 'saved' : 'all');
  const [constructionCity, setConstructionCity] = useState<'All' | 'Pune' | 'Panvel, Mumbai' | 'Nashik'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredConstructionPhotos = useMemo(() => {
    if (constructionCity === 'All') return CONSTRUCTION_GALLERY;
    return CONSTRUCTION_GALLERY.filter((item) => item.location === constructionCity);
  }, [constructionCity]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredConstructionPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredConstructionPhotos.length) % filteredConstructionPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredConstructionPhotos.length]);

  // Deep-linking: if URL contains ?item=slug or ?property=slug, navigate directly to residence
  useEffect(() => {
    const itemSlug = searchParams.get('property') || searchParams.get('item');
    if (itemSlug) {
      router.push(`/properties/${itemSlug}`);
    }
  }, [searchParams, router]);

  const savedRaw = React.useSyncExternalStore(subscribeSaved, getSavedSnapshot, () => '[]');
  const savedIds: string[] = useMemo(() => {
    try {
      return JSON.parse(savedRaw);
    } catch {
      return [];
    }
  }, [savedRaw]);

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: initialQuery,
    listingType: initialListingType,
    city: initialCity,
    propertyType: initialType,
    bedrooms: 'all',
    minPriceCr: '',
    maxPriceCr: '',
    pricePreset: 'all',
    selectedAmenities: [],
    sortBy: 'featured'
  });

  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      listingType: 'all',
      city: 'All Cities',
      propertyType: 'All Types',
      bedrooms: 'all',
      minPriceCr: '',
      maxPriceCr: '',
      pricePreset: 'all',
      selectedAmenities: [],
      sortBy: 'featured'
    });
  };

  const handleClearAllSaved = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('aura_saved_properties', JSON.stringify([]));
      window.dispatchEvent(new Event('aura_favorites_updated'));
    }
  };

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Saved tab filter
    if (activeTab === 'saved') {
      result = result.filter(p => savedIds.includes(p.id));
    }

    // Listing Type (Buy / Rent)
    if (filters.listingType !== 'all') {
      result = result.filter(p => p.listingType === filters.listingType);
    }

    // Category from URL
    if (initialCategory && initialCategory !== 'all') {
      result = result.filter(p => p.category === initialCategory);
    }

    // City
    if (filters.city !== 'All Cities' && filters.city !== '') {
      const targetCity = filters.city.toLowerCase();
      result = result.filter(p => {
        const propCity = p.location.city.toLowerCase();
        return propCity === targetCity || propCity.includes(targetCity) || targetCity.includes(propCity);
      });
    }

    // Property Type
    if (filters.propertyType !== 'All Types' && filters.propertyType !== '') {
      result = result.filter(p => p.propertyType.toLowerCase() === filters.propertyType.toLowerCase());
    }

    // Bedrooms (BHK)
    if (filters.bedrooms !== 'all') {
      const bNum = Number(filters.bedrooms);
      if (bNum === 5) {
        result = result.filter(p => p.bedrooms >= 5);
      } else if (bNum > 0) {
        result = result.filter(p => p.bedrooms === bNum);
      }
    }

    // Price Presets (₹ 40 Lakh – ₹ 90 Lakh)
    if (filters.pricePreset === '40_55l') {
      result = result.filter(p => p.listingType === 'buy' && p.price >= 4000000 && p.price <= 5500000);
    } else if (filters.pricePreset === '55_75l') {
      result = result.filter(p => p.listingType === 'buy' && p.price > 5500000 && p.price <= 7500000);
    } else if (filters.pricePreset === '75_90l') {
      result = result.filter(p => p.listingType === 'buy' && p.price > 7500000 && p.price <= 9000000);
    } else if (filters.pricePreset === 'lease') {
      result = result.filter(p => p.listingType === 'rent');
    }

    // Custom Min / Max Price in Lakhs
    if (filters.minPriceCr !== '') {
      const minVal = parseFloat(filters.minPriceCr) * 100000;
      if (!isNaN(minVal)) {
        result = result.filter(p => p.price >= minVal);
      }
    }
    if (filters.maxPriceCr !== '') {
      const maxVal = parseFloat(filters.maxPriceCr) * 100000;
      if (!isNaN(maxVal)) {
        result = result.filter(p => p.price <= maxVal);
      }
    }

    // Luxury Amenities Multi-Select
    if (filters.selectedAmenities.length > 0) {
      result = result.filter(p => {
        return filters.selectedAmenities.every(amenityId => {
          const opt = LUXURY_AMENITIES.find(a => a.id === amenityId);
          if (!opt) return true;
          const propAmenitiesStr = p.amenities.join(' ').toLowerCase();
          return opt.keywords.some(kw => propAmenitiesStr.includes(kw));
        });
      });
    }

    // Keyword Search
    if (filters.searchQuery.trim() !== '') {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.locality.toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.amenities.some(a => a.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (filters.sortBy === 'featured') {
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    } else if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'area_desc') {
      result.sort((a, b) => b.carpetAreaSqFt - a.carpetAreaSqFt);
    } else if (filters.sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [properties, filters, initialCategory, activeTab, savedIds]);

  const savedCount = savedIds.length;

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col selection:bg-[#C9A44C]/20">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 pt-6 pb-24 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Page Breadcrumbs & Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs text-[#777263] mb-2">
            <span>Home</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#302D22] font-medium">Properties Discovery</span>
            {activeTab === 'saved' && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#C9A44C] font-semibold">Saved Favorites ({savedCount})</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#302D22]">
                {activeTab === 'saved' ? 'My Saved Favorites' : 'Luxury Real Estate Portfolio'}
              </h1>
              <p className="text-xs sm:text-sm text-[#777263] mt-1 max-w-2xl font-light leading-relaxed">
                {activeTab === 'saved' 
                  ? 'Your private shortlisted portfolio. Heart residences to bookmark them for site visit bookings or partner consultation.'
                  : 'Explore RERA-compliant residences with live on-site construction progress across Pune, Nashik, and Panvel, Mumbai.'}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#777263] bg-white border border-[#E2DCCB] px-3 py-2 rounded-xl shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#C9A44C]" />
              <span>All Listings RERA Verified & Title Inspected</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            TOP VIEW SELECTOR: All Portfolio vs My Favorites + Jump to Construction
           ========================================================================= */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-white p-2 border border-[#E2DCCB] rounded-2xl shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`touch-manipulation text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 min-h-[44px] ${
                activeTab === 'all'
                  ? 'bg-[#292719] text-white shadow-xs font-semibold'
                  : 'text-[#777263] hover:text-[#302D22] hover:bg-[#FAF9F4]'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#C9A44C]" />
              <span>All Portfolio</span>
              <span className="text-xs bg-white/20 text-[#FAF9F4] px-2 py-0.5 rounded-full font-mono">
                {properties.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`touch-manipulation text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 min-h-[44px] ${
                activeTab === 'saved'
                  ? 'bg-[#C9A44C] text-[#292719] shadow-xs font-semibold'
                  : 'text-[#777263] hover:text-[#302D22] hover:bg-[#FAF9F4]'
              }`}
            >
              <Heart className={`w-4 h-4 ${savedCount > 0 ? 'fill-red-500 text-red-500' : 'text-[#C9A44C]'}`} />
              <span>My Favorites</span>
              <span className="text-xs bg-black/15 px-2 py-0.5 rounded-full font-mono">
                {savedCount}
              </span>
            </button>

            <a
              href="#construction-gallery"
              className="touch-manipulation text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 min-h-[44px] text-[#706028] hover:bg-[#F1EDE2]"
            >
              <HardHat className="w-4 h-4 text-[#C9A44C]" />
              <span>Construction Gallery ({CONSTRUCTION_GALLERY.length})</span>
            </a>
          </div>

          {activeTab === 'saved' && savedCount > 0 && (
            <button
              type="button"
              onClick={handleClearAllSaved}
              className="touch-manipulation text-xs font-medium text-[#777263] hover:text-red-600 flex items-center gap-1 px-3 py-2 rounded-lg transition-colors min-h-[40px]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Saved Favorites</span>
            </button>
          )}
        </div>

        {/* Filter Bar Component */}
        <div className="mb-8">
          <PropertyFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
            totalResults={filteredProperties.length}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </div>

        {/* Properties Grid / List */}
        {filteredProperties.length > 0 ? (
          <div className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
              : 'space-y-6'
          }>
            {filteredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} viewMode={viewMode} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E2DCCB] rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto my-10 space-y-4 shadow-sm">
            {activeTab === 'saved' ? (
              <>
                <div className="w-14 h-14 rounded-full bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mx-auto shadow-xs">
                  <Bookmark className="w-6 h-6 text-[#C9A44C]" />
                </div>
                <h3 className="font-serif text-2xl text-[#302D22]">No Saved Favorites Yet</h3>
                <p className="text-xs sm:text-sm text-[#777263] leading-relaxed font-light">
                  You haven’t shortlisted any residences yet. Click the heart icon on any property to bookmark it here for direct partner consultation.
                </p>
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => setActiveTab('all')}
                    className="touch-manipulation bg-[#292719] hover:bg-[#706028] text-white text-xs font-semibold tracking-wider uppercase px-6 py-3 rounded-xl transition-all shadow min-h-[44px]"
                  >
                    Browse Luxury Portfolio
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="w-14 h-14 rounded-full bg-[#FAF9F4] border border-[#E2DCCB] flex items-center justify-center text-[#C9A44C] mx-auto shadow-xs">
                  <Search className="w-6 h-6 text-[#C9A44C]" />
                </div>
                <h3 className="font-serif text-2xl text-[#302D22]">No Matching Residences Found</h3>
                <p className="text-xs sm:text-sm text-[#777263] leading-relaxed font-light">
                  We couldn’t find properties matching your price, BHK, or amenity criteria. Try resetting selected filters or ask our AI Property Assistant for off-market options.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={handleResetFilters}
                    className="touch-manipulation bg-[#292719] hover:bg-[#706028] text-white text-xs font-semibold tracking-wider uppercase px-6 py-3 rounded-xl transition-all shadow min-h-[44px]"
                  >
                    Reset All Filters
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* =========================================================================
            LIVE ON-SITE CONSTRUCTION PROGRESS & ENGINEERING GALLERY
           ========================================================================= */}
        <section
          id="construction-gallery"
          className="mt-16 pt-12 border-t border-[#E2DCCB] scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#706028] uppercase">
                <HardHat className="w-4 h-4 text-[#C9A44C]" />
                <span>On-Site Engineering Transparency</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#302D22]">
                Live Construction Progress & Site Images
              </h2>
              <p className="text-xs sm:text-sm text-[#777263] max-w-2xl font-light leading-relaxed">
                Real, unedited on-site photographs from our active residential developments across Pune, Panvel (Mumbai), and Nashik — documenting RCC superstructure, TMT reinforcement, masonry, exterior plastering, and MEP audits.
              </p>
            </div>

            {/* Interactive Location Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1EDE2] border border-[#E2DCCB] rounded-xl w-fit">
              {(['All', 'Pune', 'Panvel, Mumbai', 'Nashik'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setConstructionCity(city);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 min-h-[38px] ${
                    constructionCity === city
                      ? 'bg-[#292719] text-[#FAF9F4] shadow-xs'
                      : 'text-[#302D22] hover:bg-white/70'
                  }`}
                >
                  {city === 'All' ? `All Sites (${CONSTRUCTION_GALLERY.length})` : city}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredConstructionPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white border border-[#E2DCCB] hover:border-[#C9A44C] rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#292719]">
                  <Image
                    src={photo.url}
                    alt={photo.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292719]/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] text-[#FAF9F4]">
                    <span className="font-medium truncate">{photo.stage}</span>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#292719]/70 border border-[#C9A44C]/50 text-[#E5D18A] shrink-0">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <h3 className="text-sm font-medium text-[#302D22] group-hover:text-[#706028] transition-colors leading-snug line-clamp-2">
                    {photo.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#777263]">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A44C] shrink-0" />
                    <span className="truncate">{photo.siteName}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

      </main>

      {/* Full-Screen Construction Photo Lightbox */}
      {lightboxIndex !== null && filteredConstructionPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Construction site image viewer"
          className="fixed inset-0 z-50 bg-[#1F1D13]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#292719] border border-[#413D28] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#413D28]">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-[#E5D18A] font-medium">
                  {filteredConstructionPhotos[lightboxIndex].stage} · {filteredConstructionPhotos[lightboxIndex].siteName}
                </p>
                <h3 className="font-serif text-base sm:text-lg text-[#FAF9F4] truncate">
                  {filteredConstructionPhotos[lightboxIndex].title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-[#E5D18A]/80 tabular-nums">
                  {lightboxIndex + 1} / {filteredConstructionPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image viewer"
                  className="w-9 h-9 rounded-lg bg-[#363322] border border-[#413D28] text-[#FAF9F4] hover:text-[#E5D18A] flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#1F1D13]">
              <Image
                src={filteredConstructionPhotos[lightboxIndex].url}
                alt={filteredConstructionPhotos[lightboxIndex].title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredConstructionPhotos.length) %
                      filteredConstructionPhotos.length
                  )
                }
                aria-label="Previous construction image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#292719]/85 hover:bg-[#706028] border border-[#C9A44C]/50 text-[#FAF9F4] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredConstructionPhotos.length)
                }
                aria-label="Next construction image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#292719]/85 hover:bg-[#706028] border border-[#C9A44C]/50 text-[#FAF9F4] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingContactSystem />
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9F4] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-[#292719] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#777263] uppercase tracking-widest font-mono">Loading Properties...</p>
        </div>
      </div>
    }>
      <PropertiesContent />
    </Suspense>
  );
}
