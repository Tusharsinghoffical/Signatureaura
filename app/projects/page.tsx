import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Camera, Film } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactSystem from '@/components/floating/FloatingContactSystem';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';
import { SAMPLE_PROJECTS } from '@/lib/data/sample-data';
import { getWhatsAppLink } from '@/lib/config';

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 pt-6 pb-24 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-semibold tracking-widest text-[#C9A44C] uppercase block mb-2">
            Flagship Developments
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#302D22] leading-tight">
            Curated Architectural Developments & Estates
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#777263] font-light leading-relaxed">
            Signature Aura Baner (Pune) and Aura Sky (Mumbai) — active on-site construction, finished Italian marble lobbies, site walkthrough videos, verified MahaRERA certifications, and direct developer pricing.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-12">
          {SAMPLE_PROJECTS.map((proj) => {
            const photoCount = proj.constructionGallery?.length || 0;
            const videoCount = proj.constructionVideos?.length || 0;
            const previewPhotos = proj.constructionGallery?.slice(0, 4) || [];

            return (
              <div 
                key={proj.id}
                className="bg-white border border-[#E2DCCB] hover:border-[#C9A44C] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all grid grid-cols-1 lg:grid-cols-12 group"
              >
                {/* Image col */}
                <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#292719] flex items-center justify-center">
                  {proj.heroImage ? (
                    <SmartPropertyImage
                      src={proj.heroImage}
                      alt={proj.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      containerRatio={4 / 3}
                      quality={80}
                      hoverZoom
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 text-[#E5D18A]/80 p-8 text-center">
                      <Camera className="w-8 h-8 text-[#C9A44C]" />
                      <span className="text-xs uppercase tracking-widest">Photo Coming Soon</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-[#292719]/80 text-[#C9A44C] text-xs font-medium uppercase tracking-wider px-3 py-1 rounded backdrop-blur-xs">
                    {proj.status}
                  </div>
                  {(photoCount > 0 || videoCount > 0) && (
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 bg-[#292719]/85 text-white text-[11px] font-medium px-2.5 py-1 rounded backdrop-blur-xs">
                        <Camera className="w-3.5 h-3.5 text-[#C9A44C]" />
                        {photoCount} Site Photos
                      </span>
                      {videoCount > 0 && (
                        <span className="inline-flex items-center gap-1.5 bg-[#292719]/85 text-white text-[11px] font-medium px-2.5 py-1 rounded backdrop-blur-xs">
                          <Film className="w-3.5 h-3.5 text-[#C9A44C]" />
                          {videoCount} Project Videos
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Info col */}
                <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#777263] mb-2">
                      <span className="text-[#C9A44C] font-medium">{proj.developer}</span>
                      <span aria-hidden="true">·</span>
                      <span>{proj.locality}, {proj.city}</span>
                    </div>

                    <h2 className="font-serif text-3xl text-[#302D22] group-hover:text-[#C9A44C] transition-colors">
                      {proj.title}
                    </h2>
                    <p className="text-xs text-stone-500 italic mt-1">{proj.tagline}</p>

                    <p className="text-xs sm:text-sm text-[#777263] mt-4 leading-relaxed font-light">
                      {proj.overview}
                    </p>

                    {/* Project Work Mini Preview Strip */}
                    {previewPhotos.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-[#E2DCCB]">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                            On-Site Project Work Preview
                          </span>
                          <Link
                            href={`/projects/${proj.slug}#project-work`}
                            className="text-[11px] font-semibold text-[#C9A44C] hover:text-[#302D22] transition-colors"
                          >
                            View All {photoCount} Photos{videoCount > 0 ? ` & ${videoCount} Videos` : ''}
                          </Link>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {previewPhotos.map((item) => (
                            <Link
                              key={item.id}
                              href={`/projects/${proj.slug}#project-work`}
                              className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#292719] border border-[#E2DCCB] hover:border-[#C9A44C] transition-colors"
                              title={item.title}
                            >
                              <Image
                                src={item.imageUrl}
                                alt={item.title}
                                fill
                                sizes="140px"
                                className="object-contain object-center hover:scale-105 transition-transform duration-300"
                                referrerPolicy="no-referrer"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Highlights list */}
                    <div className="mt-5 pt-4 border-t border-[#E2DCCB] space-y-2">
                      {proj.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                          <span className="text-[#C9A44C] font-bold">―</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E2DCCB] grid grid-cols-2 gap-4 text-xs text-stone-700">
                      <div>
                        <span className="text-stone-500 block">Configurations</span>
                        <span className="font-medium text-[#302D22] block mt-0.5">{proj.configurations}</span>
                      </div>
                      <div>
                        <span className="text-stone-500 block">Price Guide</span>
                        <span className="font-medium text-[#C9A44C] block mt-0.5">{proj.priceStartingFrom}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#E2DCCB] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="inline-flex items-center gap-2 bg-[#292719] group-hover:bg-[#C9A44C] text-white text-xs font-semibold tracking-wider uppercase px-5 py-2.5 rounded transition-all"
                      >
                        <span>View Development Dossier</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/projects/${proj.slug}#project-work`}
                        className="inline-flex items-center gap-1.5 border border-[#E2DCCB] hover:border-[#C9A44C] text-[#302D22] text-xs font-semibold tracking-wider uppercase px-4 py-2.5 rounded transition-all"
                      >
                        <Camera className="w-3.5 h-3.5 text-[#C9A44C]" />
                        <span>Project Work Gallery</span>
                      </Link>
                    </div>

                    <a
                      href={getWhatsAppLink(`Hello, please share the floor plans and payment schedule for ${proj.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-medium"
                    >
                      WhatsApp Brochure
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </main>

      <Footer />
      <FloatingContactSystem />
    </div>
  );
}
