import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  Award, 
  Users2, 
  Globe2, 
  Sparkles, 
  ArrowRight,
  Phone,
  CheckCircle2,
  Camera,
  MessageSquare,
  Mail
} from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingContactSystem from '@/components/floating/FloatingContactSystem';
import SmartPropertyImage from '@/components/common/SmartPropertyImage';
import { BRAND_LOGO_URL, BUSINESS_CONFIG } from '@/lib/config';
import { SAMPLE_PROPERTIES, SAMPLE_TESTIMONIALS } from '@/lib/data/sample-data';

export default function AboutPage() {
  const leadershipTeam = [
    {
      name: 'Rakesh Desale Patil',
      gender: 'Male',
      role: 'Partner & Director',
      division: 'Strategic Land Acquisitions & Developer Alliances',
      initials: 'RDP',
      market: 'Pune Prime Corridors',
      bio: 'Founding Partner at Signature Aura Pvt. Ltd., steering land parcel aggregations, institutional builder joint ventures, and marquee luxury residential developments across Baner, Sus, Balewadi, and Pune.',
      photo: '/assets/aistudio/Rakesh_Desale_Patil_544a95af.png',
      phone: BUSINESS_CONFIG.phoneRaw,
      email: BUSINESS_CONFIG.email,
    },
    {
      name: 'Uma Bhandwalkar',
      gender: 'Female',
      role: 'Partner & Director',
      division: 'Luxury Residential Advisory & Private Client Desk',
      initials: 'UB',
      market: 'High-End Residential & Penthouses',
      bio: 'Partner at Signature Aura Pvt. Ltd., leading bespoke residential acquisitions, trophy penthouses, gated community villas, and high-net-worth investor advisory with impeccable fiduciary diligence.',
      photo: '/assets/aistudio/Uma_Bhandwalkar_abfb2459.png',
      phone: BUSINESS_CONFIG.phoneRaw,
      email: BUSINESS_CONFIG.email,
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
      phone: BUSINESS_CONFIG.phoneRaw,
      email: BUSINESS_CONFIG.email,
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
      phone: BUSINESS_CONFIG.phoneRaw,
      email: BUSINESS_CONFIG.email,
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F4] text-[#302D22] font-sans flex flex-col">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 pb-24 md:pb-0">
        
        {/* Hero Section */}
        <section className="relative py-20 sm:py-24 bg-[#292719] text-[#FAF9F4] overflow-hidden">

          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <div className="relative w-48 h-32 sm:w-60 sm:h-40 mb-6 rounded-2xl bg-white overflow-hidden ring-2 ring-[#C9A44C] shadow-2xl">
              <Image
                src={BRAND_LOGO_URL}
                alt="Signature Aura Developers"
                fill
                unoptimized
                sizes="(max-width: 640px) 192px, 240px"
                className="object-contain object-center p-2"
                priority
              />
            </div>

            <span className="text-xs font-semibold tracking-widest text-[#E5D18A] uppercase block mb-3">
              Corporate Heritage & Ethos
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-[#FAF9F4]">
              Discreet Advisory. Exemplary Real Estate.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#F1EDE2]/80 font-light leading-relaxed">
              Headquartered in Pune with advisory capabilities spanning western and northern India, Signature Aura Pvt. Ltd. bridges discerning individuals, institutional family offices, and developers with India’s most prized architectural properties.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-semibold tracking-widest text-[#706028] uppercase">
                Our Foundation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22]">
                Setting the Standard in RERA Compliance and Transparency
              </h2>
              <p className="text-sm text-[#777263] leading-relaxed font-light">
                For nearly two decades, the Indian luxury real estate landscape has evolved from fragmented representation to an institutional asset class. We champion institutional rigor: 30-year forensic title audits, strict non-disclosure safeguards, and comprehensive tax advisory for domestic and overseas capital.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A44C] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-[#302D22]">Forensic Due Diligence</h4>
                    <p className="text-xs text-[#777263]">Every property undergoes strict title clearance and RERA sanction inspection before recommendation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A44C] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-[#302D22]">Absolute Confidentiality</h4>
                    <p className="text-xs text-[#777263]">Client identity and asset transactions are protected by legally binding non-disclosure protocols.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A44C] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-[#302D22]">Global NRI Advisory</h4>
                    <p className="text-xs text-[#777263]">Dedicated desk assisting NRIs across Singapore, London, Dubai, and USA with repatriation, power of attorney, and wealth preservation.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-[#292719] border border-[#E2DCCB] p-2.5">
              <div className="grid grid-cols-2 grid-rows-2 gap-2.5 w-full h-full">
                {SAMPLE_PROPERTIES.slice(0, 4).map((prop) => (
                  <Link
                    key={prop.id}
                    href={`/properties/${prop.slug}`}
                    className="group relative rounded-xl overflow-hidden bg-[#1F1D13] border border-[#413D28] hover:border-[#C9A44C] transition-colors"
                  >
                    {prop.images[0]?.url && (
                      <SmartPropertyImage
                        src={prop.images[0].url}
                        alt={prop.title}
                        sizes="(max-width: 768px) 50vw, 25vw"
                        containerRatio={4 / 3}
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

          </div>
        </section>

        {/* Leadership Team / Board of Directors */}
        <section className="py-20 bg-[#F1EDE2] border-y border-[#E2DCCB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold tracking-widest text-[#706028] uppercase">
                Board of Directors · Signature Aura Pvt. Ltd.
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#302D22] mt-1">
                Founding Partners & Executive Leadership
              </h2>
              <p className="text-sm text-[#777263] mt-2">
                Governing directors steering strategic land acquisitions, luxury residential advisory, commercial capital, and private wealth asset management.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadershipTeam.map((leader, i) => (
                <div key={i} className="bg-white border border-[#E2DCCB] hover:border-[#C9A44C]/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between">
                  {/* Photo or Reserved Space */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#292719] flex items-center justify-center">
                    {leader.photo ? (
                      <Image
                        src={leader.photo}
                        alt={leader.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#363322] via-[#292719] to-[#1F1D13]">
                        {/* Decorative background grid pattern */}
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A44C_1px,transparent_1px)] [background-size:16px_16px]" />
                        
                        {/* Elegant Monogram Ring */}
                        <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#C9A44C]/25 via-[#C9A44C]/10 to-transparent border-2 border-[#C9A44C]/80 flex items-center justify-center shadow-xl mb-4 group-hover:border-[#C9A44C] group-hover:scale-105 transition-all">
                          <span className="font-serif text-2xl sm:text-3xl font-medium tracking-widest text-[#E5D18A]">
                            {leader.initials}
                          </span>
                        </div>

                        {/* Photo Space Reserved Pill */}
                        <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A44C]/20 border border-[#C9A44C]/40 text-[#E5D18A] text-[10px] uppercase font-semibold tracking-wider">
                          <Camera className="w-3 h-3 text-[#C9A44C]" />
                          <span>Photo Space Reserved</span>
                        </div>

                        <span className="relative z-10 text-[9px] text-[#F1EDE2]/70 uppercase tracking-widest mt-2">
                          Partner Portrait (4:5)
                        </span>
                      </div>
                    )}

                    {/* Partner Status Badge */}
                    <div className="absolute top-3 left-3 z-10 bg-[#292719]/85 backdrop-blur-xs text-[#C9A44C] text-[10px] font-semibold px-2.5 py-1 rounded border border-[#C9A44C]/45 tracking-wider uppercase">
                      Partner & Director
                    </div>
                  </div>

                  {/* Partner Information */}
                  <div className="p-5 flex flex-col">
                    <span className="text-[10px] font-semibold tracking-widest text-[#706028] uppercase block mb-1">
                      {leader.market}
                    </span>
                    <h3 className="font-serif text-xl text-[#302D22] font-medium leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-[#777263] mt-1 font-medium">
                      Partner & Director
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials Carousel/Grid */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#706028] uppercase">
              Proven Track Record
            </span>
            <h2 className="font-serif text-3xl text-[#302D22] mt-1">
              Voices of our Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SAMPLE_TESTIMONIALS.slice(0, 2).map((test) => (
              <div key={test.id} className="bg-white p-8 rounded-xl border border-[#E2DCCB] shadow-xs">
                <p className="text-[#302D22] text-sm leading-relaxed italic">
                  &ldquo;{test.quote}&rdquo;
                </p>
                <div className="mt-6 pt-5 border-t border-[#E2DCCB]">
                  <h4 className="font-semibold text-sm text-[#302D22]">{test.clientName}</h4>
                  <p className="text-xs text-[#777263] mt-0.5">{test.designation}</p>
                  {test.propertyPurchased && (
                    <p className="text-[11px] text-[#706028] font-medium mt-1">{test.propertyPurchased}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
      <FloatingContactSystem />
    </div>
  );
}
