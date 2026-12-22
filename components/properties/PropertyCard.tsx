'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  Check,
  ImageIcon
} from 'lucide-react';
import { Property } from '@/types/real-estate';
import { getOptimizedImageUrl } from '@/lib/utils';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';
import {
  FAVORITES_UPDATED_EVENT,
  SAVED_PROPERTIES_KEY,
  toggleSavedPropertyId,
} from '@/lib/client-storage';
import {
  MAX_COMPARE_ITEMS,
  getCompareSnapshot,
  subscribeCompare,
  toggleComparePropertyId,
} from '@/lib/compare-storage';

interface PropertyCardProps {
  property: Property;
  viewMode?: 'grid' | 'list';
}

function getSavedSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  try {
    return localStorage.getItem(SAVED_PROPERTIES_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function subscribeSaved(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(FAVORITES_UPDATED_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(FAVORITES_UPDATED_EVENT, callback);
  };
}

function PropertyCard({ property, viewMode = 'grid' }: PropertyCardProps) {
  const [compareLimitMsg, setCompareLimitMsg] = useState(false);

  const savedRaw = React.useSyncExternalStore(subscribeSaved, getSavedSnapshot, () => '[]');
  const isSaved = React.useMemo(() => {
    try {
      return JSON.parse(savedRaw).includes(property.id);
    } catch {
      return false;
    }
  }, [savedRaw, property.id]);

  const compareRaw = React.useSyncExternalStore(subscribeCompare, getCompareSnapshot, () => '[]');
  const isCompared = React.useMemo(() => {
    try {
      return JSON.parse(compareRaw).includes(property.id);
    } catch {
      return false;
    }
  }, [compareRaw, property.id]);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSavedPropertyId(property.id);
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleComparePropertyId(property.id);
    if (res.limitReached) {
      setCompareLimitMsg(true);
      setTimeout(() => setCompareLimitMsg(false), 2200);
    }
  };

  const rawImage = property.images[0]?.url || '';
  const primaryImage = rawImage ? getOptimizedImageUrl(rawImage, 720, 75) : '';

  if (viewMode === 'list') {
    return (
      <div className="bg-white border border-[#E2DCCB] hover:border-[#C9A44C]/60 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col md:flex-row group">
        {/* Image column */}
        <div className="relative md:w-80 aspect-[4/3] md:aspect-auto md:min-h-[240px] overflow-hidden bg-[#292719] shrink-0">
          <Link href={`/properties/${property.slug}`} className="relative flex items-center justify-center h-full w-full">
            {primaryImage ? (
              <SmartPropertyImage
                src={primaryImage}
                alt={property.title}
                sizes="(max-width: 768px) 100vw, 320px"
                containerRatio={4 / 3}
                loading="lazy"
                hoverZoom
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#777263] gap-2 p-6 text-center bg-[#F1EDE2] w-full h-full">
                <ImageIcon className="w-8 h-8 text-[#C9A44C]" />
                <span className="text-[11px] uppercase tracking-widest font-medium">Photo Coming Soon</span>
              </div>
            )}
          </Link>

          {/* Status overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
            <span className="bg-[#292719]/92 text-[#FAF9F4] text-[10px] tracking-wider uppercase px-2.5 py-1 rounded font-medium">
              {property.availability}
            </span>
          </div>

          {/* Save Button (>= 40px touch target) */}
          <button
            type="button"
            onClick={toggleSave}
            aria-label={isSaved ? 'Remove from saved' : 'Save property'}
            className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#302D22] flex items-center justify-center shadow-md transition-all touch-manipulation z-10"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#C9A44C] text-[#C9A44C]' : 'text-stone-700'}`} />
          </button>
        </div>

        {/* Content column */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#777263] mb-1.5">
              <span className="font-medium text-[#302D22]">{property.bedrooms} BHK</span>
              <span aria-hidden="true">·</span>
              <span>{property.location.locality}, {property.location.city}</span>
              {property.isReraApproved && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#706028] font-medium inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C9A44C]" />
                    MahaRERA
                  </span>
                </>
              )}
            </div>

            <Link href={`/properties/${property.slug}`}>
              <h3 className="font-serif text-xl text-[#302D22] group-hover:text-[#706028] transition-colors leading-snug">
                {property.title}
              </h3>
            </Link>

            <p className="text-xs text-[#777263] mt-2 line-clamp-2 leading-relaxed">
              {property.description}
            </p>

            {/* Specs row */}
            <div className="flex flex-wrap items-center gap-5 mt-4 pt-4 border-t border-[#E2DCCB] text-xs text-[#777263]">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-[#C9A44C]" />
                  <span>{property.bedrooms} BHK</span>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-[#C9A44C]" />
                  <span>{property.bathrooms} Baths</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 tabular-nums">
                <Maximize2 className="w-4 h-4 text-[#C9A44C]" />
                <span>{(property.carpetAreaSqFt || 0).toLocaleString('en-IN')} sq.ft. carpet</span>
              </div>
            </div>
          </div>

          {/* Price & Actions */}
          <div className="mt-5 pt-4 border-t border-[#E2DCCB] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-[#777263] uppercase tracking-wider block">Starting Price</span>
              <span className="font-serif text-2xl font-normal text-[#302D22] tabular-nums">
                {property.priceDisplay}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleToggleCompare}
                aria-pressed={isCompared}
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2.5 rounded-lg border transition-colors min-h-[42px] whitespace-nowrap ${
                  isCompared
                    ? 'bg-[#F1EDE2] border-[#C9A44C] text-[#292719]'
                    : 'bg-white border-[#E2DCCB] text-[#777263] hover:text-[#302D22] hover:border-[#C9A44C]'
                }`}
              >
                {isCompared ? <Check className="w-3.5 h-3.5 text-[#706028]" /> : <Scale className="w-3.5 h-3.5 text-[#C9A44C]" />}
                <span>{compareLimitMsg ? `Max ${MAX_COMPARE_ITEMS}` : isCompared ? 'Compared' : 'Compare'}</span>
              </button>

              <Link
                href={`/properties/${property.slug}`}
                className="inline-flex items-center gap-1.5 bg-[#292719] hover:bg-[#706028] text-white text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors min-h-[42px] whitespace-nowrap"
              >
                <span>View Home</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="bg-white border border-[#E2DCCB] hover:border-[#C9A44C] rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col group">
      {/* Property Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#292719]">
        <Link href={`/properties/${property.slug}`} className="relative flex items-center justify-center h-full w-full">
          {primaryImage ? (
            <SmartPropertyImage
              src={primaryImage}
              alt={property.title}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              containerRatio={4 / 3}
              loading="lazy"
              hoverZoom
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#777263] gap-2 p-6 text-center bg-[#F1EDE2] w-full h-full">
              <ImageIcon className="w-8 h-8 text-[#C9A44C]" />
              <span className="text-[11px] uppercase tracking-widest font-medium">Photo Coming Soon</span>
            </div>
          )}
        </Link>

        {/* Ambient Vignette Gradient (bottom only so full building stays crisp) */}
        {primaryImage && (
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
        )}

        {/* Availability status */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="bg-[#292719]/90 text-[#FAF9F4] border border-white/15 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded font-medium">
            {property.availability}
          </span>
        </div>

        {/* Save to favorites button */}
        <button
          type="button"
          onClick={toggleSave}
          aria-label={isSaved ? 'Remove from saved' : 'Save property'}
          className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-[#292719]/85 hover:bg-[#292719] text-white flex items-center justify-center border border-white/15 transition-colors shadow touch-manipulation z-10"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#C9A44C] text-[#C9A44C]' : 'text-stone-200'}`} />
        </button>

        {/* Price Overlay */}
        <div className="absolute bottom-3 left-3 bg-[#292719]/92 border border-white/10 text-white px-3 py-1.5 rounded-lg shadow-md">
          <span className="font-serif text-lg font-normal tracking-wide text-[#E5D18A] tabular-nums">
            {property.priceDisplay}
          </span>
        </div>

        {/* City label */}
        <div className="absolute bottom-3 right-3 text-[11px] text-stone-100 bg-black/70 px-2.5 py-1 rounded flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#C9A44C]" />
          <span>{property.location.city}</span>
        </div>
      </div>

      {/* Property Card Info */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#777263] mb-1.5">
            <span className="text-[#302D22] font-semibold">{property.bedrooms} BHK</span>
            <span aria-hidden="true">·</span>
            <span>{property.location.locality}</span>
            {property.isReraApproved && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#706028] font-medium inline-flex items-center gap-0.5">
                  <ShieldCheck className="w-3 h-3 text-[#C9A44C]" />
                  RERA
                </span>
              </>
            )}
          </div>

          <Link href={`/properties/${property.slug}`}>
            <h3 className="font-serif text-xl text-[#302D22] group-hover:text-[#706028] transition-colors leading-snug line-clamp-1 font-normal">
              {property.title}
            </h3>
          </Link>

          <p className="text-xs text-[#777263] mt-2 line-clamp-2 leading-relaxed font-light">
            {property.tagline || property.description}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs text-[#302D22] tabular-nums">
            {property.bathrooms > 0 && <span>{property.bathrooms} Baths</span>}
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span>{(property.carpetAreaSqFt || 0).toLocaleString('en-IN')} sq.ft. carpet</span>
          </div>
        </div>

        {/* Actions footer */}
        <div className="mt-4 pt-3.5 border-t border-[#E2DCCB] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleCompare}
            aria-pressed={isCompared}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border transition-colors min-h-[38px] whitespace-nowrap touch-manipulation ${
              isCompared
                ? 'bg-[#F1EDE2] border-[#C9A44C] text-[#292719]'
                : 'bg-[#FAF9F4] border-[#E2DCCB] text-[#777263] hover:text-[#302D22] hover:border-[#C9A44C]'
            }`}
          >
            {isCompared ? (
              <Check className="w-3.5 h-3.5 text-[#706028]" />
            ) : (
              <Scale className="w-3.5 h-3.5 text-[#C9A44C]" />
            )}
            <span>{compareLimitMsg ? `Max ${MAX_COMPARE_ITEMS}` : isCompared ? 'Compared' : 'Compare'}</span>
          </button>

          <Link
            href={`/properties/${property.slug}`}
            className="text-xs font-semibold uppercase tracking-wider text-[#302D22] group-hover:text-[#706028] inline-flex items-center gap-1 transition-colors min-h-[38px] px-1 whitespace-nowrap"
          >
            <span>View Home</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default React.memo(PropertyCard);
