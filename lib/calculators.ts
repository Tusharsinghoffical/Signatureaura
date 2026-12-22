export type MaharashtraCityKey = 'pune' | 'nashik' | 'panvel';

export interface CityStampDutyConfig {
  label: string;
  shortLabel: string;
  maleRate: number;
  femaleRate: number;
  note: string;
}

export const MAHARASHTRA_STAMP_DUTY: Record<MaharashtraCityKey, CityStampDutyConfig> = {
  pune: {
    label: 'Pune (PMC / Baner-Sus / Balewadi)',
    shortLabel: 'Pune',
    maleRate: 7,
    femaleRate: 6,
    note: '5% Stamp Duty + 1% LBT + 1% Metro Cess (1% women buyer concession)',
  },
  panvel: {
    label: 'Panvel / Navi Mumbai (PMC / CIDCO)',
    shortLabel: 'Panvel, Mumbai',
    maleRate: 7,
    femaleRate: 6,
    note: '5% Stamp Duty + 1% LBT + 1% Metro Cess (1% women buyer concession)',
  },
  nashik: {
    label: 'Nashik (NMC / Gangapur Road)',
    shortLabel: 'Nashik',
    maleRate: 6,
    femaleRate: 5,
    note: '5% Stamp Duty + 1% Local Cess (1% women buyer concession)',
  },
};

export function inferCityKey(city?: string): MaharashtraCityKey {
  const lower = (city || '').toLowerCase();
  if (lower.includes('nashik')) return 'nashik';
  if (lower.includes('panvel') || lower.includes('mumbai')) return 'panvel';
  return 'pune';
}

export function inferIsReadyToMove(availability?: string): boolean {
  return (availability || '').toLowerCase().includes('ready');
}

export interface CostBreakdownInput {
  propertyPrice: number;
  downPaymentPct: number;
  annualInterestRate: number;
  tenureYears: number;
  cityKey: MaharashtraCityKey;
  isFemaleBuyer: boolean;
  isReadyToMove: boolean;
}

export interface CostBreakdownResult {
  loanAmount: number;
  downPaymentAmount: number;
  monthlyEmi: number;
  totalInterest: number;
  totalLoanPayable: number;
  stampDutyRate: number;
  stampDutyAmount: number;
  registrationFee: number;
  gstRate: number;
  gstAmount: number;
  taxesAndFeesTotal: number;
  allInclusiveCost: number;
  upfrontCashRequired: number;
}

export function calculateHomePurchaseCost(input: CostBreakdownInput): CostBreakdownResult {
  const price = Math.max(0, input.propertyPrice);
  const downPaymentPct = Math.min(80, Math.max(10, input.downPaymentPct));
  const downPaymentAmount = Math.round(price * (downPaymentPct / 100));
  const loanAmount = Math.max(0, price - downPaymentAmount);

  const monthlyRate = input.annualInterestRate / 12 / 100;
  const totalMonths = Math.max(1, input.tenureYears * 12);

  let monthlyEmi = 0;
  if (monthlyRate === 0) {
    monthlyEmi = loanAmount / totalMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    monthlyEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
  }
  monthlyEmi = Math.round(monthlyEmi);

  const totalLoanPayable = monthlyEmi * totalMonths;
  const totalInterest = Math.max(0, totalLoanPayable - loanAmount);

  const cityCfg = MAHARASHTRA_STAMP_DUTY[input.cityKey];
  const stampDutyRate = input.isFemaleBuyer ? cityCfg.femaleRate : cityCfg.maleRate;
  const stampDutyAmount = Math.round(price * (stampDutyRate / 100));

  // Maharashtra registration fee is 1% capped at ₹30,000 for residential properties
  const registrationFee = Math.min(30000, Math.round(price * 0.01));

  // GST: 0% for Ready-to-Move / OC received; 1% affordable (≤ ₹45L); 5% standard under-construction
  const gstRate = input.isReadyToMove ? 0 : price <= 4500000 ? 1 : 5;
  const gstAmount = Math.round(price * (gstRate / 100));

  const taxesAndFeesTotal = stampDutyAmount + registrationFee + gstAmount;
  const allInclusiveCost = price + taxesAndFeesTotal;
  const upfrontCashRequired = downPaymentAmount + taxesAndFeesTotal;

  return {
    loanAmount,
    downPaymentAmount,
    monthlyEmi,
    totalInterest,
    totalLoanPayable,
    stampDutyRate,
    stampDutyAmount,
    registrationFee,
    gstRate,
    gstAmount,
    taxesAndFeesTotal,
    allInclusiveCost,
    upfrontCashRequired,
  };
}

export function formatIndianCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatCompactINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹ ${(amount / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    return `₹ ${(amount / 100000).toFixed(2).replace(/\.00$/, '')} Lakh`;
  }
  return formatIndianCurrency(amount);
}
