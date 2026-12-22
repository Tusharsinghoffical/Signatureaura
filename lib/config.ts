import { BusinessConfig } from '@/types/real-estate';

export const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261201-WA0019_2b6d8722.jpg?v=4';

export const BUSINESS_CONFIG: BusinessConfig = {
  companyName: "Signature Aura Pvt. Ltd.",
  tagline: "MahaRERA-Verified 2 & 3 BHK Residences & Advisory",
  logoText: "SIGNATURE AURA DEVELOPERS",
  phoneNumber: "+91 88056 21111",
  phoneRaw: "+918805621111",
  whatsappNumber: "918805621111",
  email: "auradevelopersindia@gmail.com",
  officeAddress: "Office No. 812, Millennium Towers, Near Nanaware Bridge, Baner-Sus, Pune",
  city: "Pune",
  state: "Maharashtra",
  pincode: "411021",
  reraRegistration: "",
  announcementBarText: "MahaRERA-Verified 2 & 3 BHK Homes in Pune (Baner-Sus), Nashik (Gangapur Road) & Panvel, Mumbai — ₹ 45L to ₹ 85L.",
  businessHours: "Monday – Saturday: 9:30 AM – 7:30 PM IST (Sunday by VIP appointment)",
  googleMapsUrl: "https://maps.google.com/?q=Millennium+Towers+Baner+Sus+Road+Pune+411021",
  socials: {
    instagram: "https://instagram.com/signatureaurarealty",
    facebook: "https://facebook.com/signatureaurarealty",
    linkedin: "https://linkedin.com/company/signature-aura-pvt-ltd",
    youtube: "https://youtube.com/@signatureaura",
  },
};

export function getWhatsAppLink(customMessage?: string, propertyTitle?: string, propertyUrl?: string): string {
  let message = `Hello Signature Aura, I am interested in exploring your 2 & 3 BHK residences in Pune, Nashik, or Panvel (Mumbai).`;
  
  if (propertyTitle) {
    message = `Hello Signature Aura, I am interested in "${propertyTitle}". Could you share the detailed brochure, floor plans, and arrange a private site visit?`;
    if (propertyUrl) {
      message += ` (Link: ${propertyUrl})`;
    }
  } else if (customMessage) {
    message = customMessage;
  }
  
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹ ${cr.toFixed(2).replace(/\.00$/, '')} Cr`;
  } else if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹ ${lakh.toFixed(2).replace(/\.00$/, '')} Lakh`;
  }
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

export function createWhatsAppRedirectUrl(details: {
  title?: string;
  fullName: string;
  phone: string;
  email?: string;
  interest?: string;
  location?: string;
  budget?: string;
  preferredDate?: string;
  timeSlot?: string;
  notes?: string;
  origin?: string;
}): string {
  const cleanNumber = (BUSINESS_CONFIG.whatsappNumber || '918805621111').replace(/[^0-9]/g, '');
  
  const lines: string[] = [
    `*🏛️ ${details.title || 'NEW INQUIRY · SIGNATURE AURA™'}*`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `👤 *Name:* ${details.fullName.trim()}`,
    `📞 *Phone:* ${details.phone.trim()}`,
  ];

  if (details.email && details.email.trim()) {
    lines.push(`✉️ *Email:* ${details.email.trim()}`);
  }
  if (details.interest && details.interest.trim()) {
    lines.push(`🎯 *Interest/Property:* ${details.interest.trim()}`);
  }
  if (details.location && details.location.trim()) {
    lines.push(`📍 *Location:* ${details.location.trim()}`);
  }
  if (details.budget && details.budget.trim()) {
    lines.push(`💰 *Budget:* ${details.budget.trim()}`);
  }
  if (details.preferredDate && details.preferredDate.trim()) {
    lines.push(`📅 *Preferred Date:* ${details.preferredDate.trim()}${details.timeSlot ? ` (${details.timeSlot.trim()})` : ''}`);
  }
  if (details.notes && details.notes.trim()) {
    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`📝 *Message / Notes:*`);
    lines.push(`"${details.notes.trim()}"`);
  }
  lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━`);
  lines.push(`🌐 *Origin:* ${details.origin || 'Website Contact Portal'}`);

  const fullText = lines.join('\n');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(fullText)}`;
}

export function redirectToWhatsApp(url: string) {
  if (typeof window !== 'undefined') {
    window.location.href = url;
  }
}

export function getSiteUrl(): string {
  const publicUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (publicUrl && publicUrl !== 'MY_APP_URL') {
    return publicUrl.replace(/\/$/, '');
  }

  const appUrl = process.env.APP_URL?.trim();
  if (appUrl && appUrl !== 'MY_APP_URL') {
    return appUrl.replace(/\/$/, '');
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return `https://${vercelProdUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  }

  return 'https://www.signatureauradeveloper.com';
}
