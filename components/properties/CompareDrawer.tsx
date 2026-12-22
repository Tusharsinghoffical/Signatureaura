'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Scale, Trash2, X, MessageSquare, ImageIcon } from 'lucide-react';
import { Property } from '@/types/real-estate';
import {
  MAX_COMPARE_ITEMS,
  clearCompareProperties,
  getCompareSnapshot,
  removeComparePropertyId,
  subscribeCompare,
} from '@/lib/compare-storage';
import { calculateHomePurchaseCost, formatIndianCurrency, inferCityKey, inferIsReadyToMove } from '@/lib/calculators';
import { getWhatsAppLink } from '@/lib/config';
import { getOptimizedImageUrl } from '@/lib/utils';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';

interface CompareDrawerProps {
  properties: Property[];
  /** Shifts floating compare bar slightly upward when another bottom bar is visible (e.g. mobile property detail CTA bar) */
  bottomOffsetClass?: string;
}

export default function CompareDrawer({
  properties,
  bottomOffsetClass = 'bottom-3 md:bottom-5',
}: CompareDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const compareRaw = React.useSyncExternalStore(subscribeCompare, getCompareSnapshot, () => '[]');
  const compareIds: string[] = useMemo(() => {
    try {
      const parsed = JSON.parse(compareRaw);
      return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE_ITEMS).map(String) : [];
    } catch {
      return [];
    }
  }, [compareRaw]);

  const selectedProperties = useMemo(
    () =>
      compareIds
        .map((id) => properties.find((p) => p.id === id))
        .filter((p): p is Property => Boolean(p)),
    [compareIds, properties]
  );

  if (selectedProperties.length === 0) {
    return null;
  }

  const lowestPrice = Math.min(...selectedProperties.map((p) => p.price));
  const largestCarpet = Math.max(...selectedProperties.map((p) => p.carpetAreaSqFt));
  const lowestRate = Math.min(...selectedProperties.map((p) => p.pricePerSqFt || Number.MAX_SAFE_INTEGER));

  const sharedAmenities = Array.from(
    new Set(selectedProperties.flatMap((p) => p.amenities.slice(0, 5)))
  ).slice(0, 7);

  const compareSummaryMessage = `Hello Signature Aura, I am comparing these homes and would like your advice on which fits best:\n${selectedProperties
    .map((p, idx) => `${idx + 1}. ${p.title} (${p.priceDisplay}, ${p.carpetAreaSqFt} sq.ft.)`)
    .join('\n')}`;

  return (
    <>
      {/* Compact Sticky Compare Bar */}
      <div
        className={`fixed left-3 right-18 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 z-30 ${bottomOffsetClass} max-w-[calc(100vw-5.5rem)] sm:max-w-2xl`}
      >
        <div className="bg-[#292719] text-[#FAF9F4] border border-[#C9A44C]/60 rounded-2xl shadow-2xl px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Scale className="w-4 h-4 text-[#E5D18A] shrink-0" />
            <div className="hidden sm:flex items-center -space-x-2 shrink-0">
              {selectedProperties.map((p) => {
                const thumbUrl = p.images[0]?.url ? getOptimizedImageUrl(p.images[0].url, 120, 70) : '';
                return (
                  <div
                    key={p.id}
                    className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E5D18A] bg-[#363322] flex items-center justify-center"
                  >
                    {thumbUrl ? (
                      <Image
                        src={thumbUrl}
                        alt={p.title}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5 text-[#E5D18A]" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Compare Homes ({selectedProperties.length}/{MAX_COMPARE_ITEMS})
              </p>
              <p className="text-[11px] text-stone-300 truncate hidden sm:block">
                {selectedProperties.length < 2
                  ? 'Add 1 more home to compare side by side'
                  : 'Ready for side-by-side comparison'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => clearCompareProperties()}
              aria-label="Clear comparison list"
              className="w-9 h-9 rounded-lg border border-[#413D28] text-stone-300 hover:text-white hover:border-[#C9A44C] flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="min-h-[38px] px-3.5 sm:px-4 rounded-xl bg-[#C9A44C] hover:bg-[#E5D18A] text-[#292719] text-xs font-semibold whitespace-nowrap transition-colors"
            >
              Compare Now
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side property comparison"
          className="fixed inset-0 z-50 bg-[#1F1D13]/80 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-5xl bg-[#FAF9F4] text-[#302D22] rounded-t-3xl sm:rounded-2xl border border-[#E2DCCB] shadow-2xl max-h-[90dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle on mobile */}
            <div className="sm:hidden pt-3 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-stone-300" />
            </div>

            {/* Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#E2DCCB] bg-white flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#706028]">
                  Side-by-Side Comparison
                </p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#302D22]">
                  Compare Selected Residences ({selectedProperties.length})
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    clearCompareProperties();
                    setIsOpen(false);
                  }}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#777263] hover:text-red-700 px-3 py-2 rounded-lg border border-[#E2DCCB] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close comparison"
                  className="w-10 h-10 rounded-xl bg-[#FAF9F4] border border-[#E2DCCB] hover:border-[#C9A44C] flex items-center justify-center text-[#302D22]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Comparison Table */}
            <div className="overflow-auto flex-1 px-4 sm:px-7 py-5">
              <div className="min-w-[600px]">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="align-top">
                      <th className="w-36 sm:w-44 pb-4 pr-3 font-semibold text-[#777263] uppercase tracking-wider text-[11px]">
                        Attribute
                      </th>
                      {selectedProperties.map((prop) => (
                        <th key={prop.id} className="pb-4 px-2.5 align-top font-normal">
                          <div className="bg-white border border-[#E2DCCB] rounded-xl overflow-hidden">
                            <div className="relative aspect-[4/3] w-full bg-[#292719] flex items-center justify-center overflow-hidden">
                              {prop.images[0]?.url ? (
                                <SmartPropertyImage
                                  src={getOptimizedImageUrl(prop.images[0].url, 480, 75)}
                                  alt={prop.title}
                                  sizes="260px"
                                  containerRatio={4 / 3}
                                  quality={75}
                                />
                              ) : (
                                <div className="flex flex-col items-center justify-center text-[#777263] gap-1.5 bg-[#F1EDE2] w-full h-full">
                                  <ImageIcon className="w-6 h-6 text-[#C9A44C]" />
                                  <span className="text-[10px] uppercase tracking-wider">No Photo</span>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => removeComparePropertyId(prop.id)}
                                aria-label={`Remove ${prop.title} from comparison`}
                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/95 text-[#302D22] hover:text-red-700 flex items-center justify-center shadow"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="p-3">
                              <p className="text-[11px] text-[#706028] font-medium">
                                {prop.location.locality}, {prop.location.city}
                              </p>
                              <Link
                                href={`/properties/${prop.slug}`}
                                onClick={() => setIsOpen(false)}
                                className="font-serif text-base text-[#302D22] hover:text-[#706028] line-clamp-2 leading-snug mt-0.5 block"
                              >
                                {prop.title}
                              </Link>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E2DCCB]">
                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Price</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 tabular-nums">
                          <span className="font-serif text-lg text-[#302D22]">{p.priceDisplay}</span>
                          {selectedProperties.length > 1 && p.price === lowestPrice && (
                            <span className="block text-[11px] font-semibold text-emerald-700">
                              Lowest price
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Est. Monthly EMI</td>
                      {selectedProperties.map((p) => {
                        const calc = calculateHomePurchaseCost({
                          propertyPrice: p.price,
                          downPaymentPct: 20,
                          annualInterestRate: 8.65,
                          tenureYears: 20,
                          cityKey: inferCityKey(p.location.city),
                          isFemaleBuyer: false,
                          isReadyToMove: inferIsReadyToMove(p.availability),
                        });
                        return (
                          <td key={p.id} className="py-3 px-2.5 tabular-nums">
                            <span className="font-semibold text-[#302D22]">
                              {formatIndianCurrency(calc.monthlyEmi)} / mo
                            </span>
                            <span className="block text-[11px] text-[#777263]">
                              20% down · 8.65% · 20 yrs
                            </span>
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Rate / sq.ft.</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 tabular-nums">
                          <span className="text-[#302D22] font-medium">
                            ₹ {(p.pricePerSqFt || 0).toLocaleString('en-IN')} / sq.ft.
                          </span>
                          {selectedProperties.length > 1 && p.pricePerSqFt === lowestRate && (
                            <span className="block text-[11px] font-semibold text-emerald-700">
                              Best rate
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Configuration</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 text-[#302D22] font-medium">
                          {p.bedrooms} BHK · {p.bathrooms} Baths · {p.balconies} Balconies
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Carpet Area</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 tabular-nums">
                          <span className="font-medium text-[#302D22]">
                            {p.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft.
                          </span>
                          <span className="block text-[11px] text-[#777263]">
                            Super: {p.superAreaSqFt.toLocaleString('en-IN')} sq.ft.
                          </span>
                          {selectedProperties.length > 1 && p.carpetAreaSqFt === largestCarpet && (
                            <span className="block text-[11px] font-semibold text-emerald-700">
                              Largest carpet area
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Possession</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 text-[#302D22] font-medium">
                          {p.availability}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">Floor & Parking</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 text-[#302D22]">
                          Floor {p.floor} of {p.totalFloors}
                          <span className="block text-[11px] text-[#777263]">{p.parking}</span>
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="py-3 pr-3 font-medium text-[#777263]">MahaRERA</td>
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="py-3 px-2.5 font-mono text-[11px] text-[#706028]">
                          {p.reraNumber || 'Verified'}
                        </td>
                      ))}
                    </tr>

                    {sharedAmenities.map((amenity) => (
                      <tr key={amenity}>
                        <td className="py-2.5 pr-3 text-[#777263]">{amenity}</td>
                        {selectedProperties.map((p) => {
                          const hasIt = p.amenities.some((a) =>
                            a.toLowerCase().includes(amenity.toLowerCase().slice(0, 10))
                          );
                          return (
                            <td key={p.id} className="py-2.5 px-2.5">
                              {hasIt ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                  <Check className="w-3.5 h-3.5" />
                                  Included
                                </span>
                              ) : (
                                <span className="text-stone-400">Ask advisor</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}

                    <tr>
                      <td className="pt-4 pr-3" />
                      {selectedProperties.map((p) => (
                        <td key={p.id} className="pt-4 px-2.5">
                          <Link
                            href={`/properties/${p.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-[#292719] hover:bg-[#706028] text-white text-xs font-semibold uppercase tracking-wider px-3 py-2.5 rounded-xl transition-colors"
                          >
                            <span>View Home</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-5 sm:px-7 py-4 border-t border-[#E2DCCB] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 pb-safe">
              <p className="text-xs text-[#777263] text-center sm:text-left">
                Want a side-by-side developer cost sheet for these shortlisted homes?
              </p>
              <a
                href={getWhatsAppLink(compareSummaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask Advisor to Compare</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
