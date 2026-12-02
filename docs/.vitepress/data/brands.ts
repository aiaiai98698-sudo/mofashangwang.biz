import brandsRaw from './brands.json';
import affiliatesRaw from './affiliates.json';

export interface BrandPlan {
  name: string;
  cycle: 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'biennial' | 'triennial' | 'onetime' | 'other';
  cycleLabel: string;
  priceCNY: number | null;
  trafficRaw: string;
  trafficGB: number | null;
  trafficPeriod: string;
  isAnnualTotalPool: boolean;
  monthlyEquivalent: number | null;
  isHistorical: boolean;
}

export interface SpeedtestPoint {
  region: string;
  latencyMs: number;
  downloadMbps: number;
}

export interface MeasuredScreenshot {
  image: string;
  testedAt: string;
  protocolDisplayed: string;
  toolFamily: string;
  dataStatus: string;
  reviewStatus: string;
  caption: string;
}

export interface BrandEntity {
  id: string;
  rank: number;
  name: string;
  slug: string;
  badge: string;
  isPrimary: boolean;
  isFeatured: boolean;
  archiveStatus: 'user-verified' | 'historical';
  accentColor: string;
  logo: string | null;
  gsyEvidence: string[];
  sinceYear: number | null;
  affiliateUrl: string;
  altAffiliateUrls: string[];
  promoCode: string | null;
  promoNote: string;
  basicSummary: string;
  entryHint: string;
  features: string[];
  protocols: string[];
  lineTypes: string[];
  clientPolicy: string;
  supportsThirdParty: boolean;
  hasProprietaryClient: boolean;
  plans: BrandPlan[];
  historicalPlans: BrandPlan[];
  hasFullPlanTable: boolean;
  lowestMonthly: BrandPlan | null;
  lowestAnnual: BrandPlan | null;
  lowestOnetime: BrandPlan | null;
  speedtestText: SpeedtestPoint[];
  speedtestNote: string;
  measuredScreenshot: MeasuredScreenshot | null;
  aiStreaming: {
    supported: string[];
    nodeDependent: string[];
    note: string;
  };
  description: string;
  auditNote: string;
  updatedAt: string;
}

export interface AffiliateRecord {
  id: string;
  rank: number;
  name: string;
  slug: string;
  isPrimary: boolean;
  isFeatured: boolean;
  archiveStatus: string;
  url: string;
  altUrls: string[];
  promoCode: string | null;
  promoNote: string;
  rel: string;
  target: string;
  disclosure: string;
}

export const BRANDS: BrandEntity[] = brandsRaw as BrandEntity[];
export const AFFILIATES: AffiliateRecord[] = affiliatesRaw as AffiliateRecord[];

export const PRIMARY_BRAND = BRANDS.find(b => b.isPrimary)!;
export const FEATURED_BRANDS = BRANDS.filter(b => b.isFeatured).sort((a, b) => a.rank - b.rank);
export const ACTIVE_BRANDS = BRANDS.filter(b => b.archiveStatus !== 'historical');
export const HISTORICAL_BRANDS = BRANDS.filter(b => b.archiveStatus === 'historical');

export function getBrandBySlug(slug: string): BrandEntity | undefined {
  return BRANDS.find(b => b.slug === slug);
}

export interface FlattenedPlanRow {
  brandName: string;
  brandSlug: string;
  brandRank: number;
  isPrimary: boolean;
  isFeatured: boolean;
  accentColor: string;
  affiliateUrl: string;
  promoCode: string | null;
  planName: string;
  cycle: BrandPlan['cycle'];
  cycleLabel: string;
  priceCNY: number;
  trafficRaw: string;
  trafficGB: number | null;
  trafficPeriod: string;
  isAnnualTotalPool: boolean;
  monthlyEquivalent: number | null;
  cnyPerGB: number | null;
}

export function getActivePlansByCycle(cycle: 'monthly' | 'annual' | 'onetime'): FlattenedPlanRow[] {
  const rows: FlattenedPlanRow[] = [];
  for (const b of ACTIVE_BRANDS) {
    for (const p of b.plans) {
      if (p.cycle !== cycle || p.priceCNY === null) continue;
      let totalGBForCost = p.trafficGB;
      if (cycle === 'annual' && p.trafficGB && !p.isAnnualTotalPool) {
        totalGBForCost = p.trafficGB * 12;
      }
      const cnyPerGB = totalGBForCost && totalGBForCost > 0 ? +(p.priceCNY / totalGBForCost).toFixed(4) : null;
      rows.push({
        brandName: b.name,
        brandSlug: b.slug,
        brandRank: b.rank,
        isPrimary: b.isPrimary,
        isFeatured: b.isFeatured,
        accentColor: b.accentColor,
        affiliateUrl: b.affiliateUrl,
        promoCode: b.promoCode,
        planName: p.name,
        cycle: p.cycle,
        cycleLabel: p.cycleLabel,
        priceCNY: p.priceCNY,
        trafficRaw: p.trafficRaw,
        trafficGB: p.trafficGB,
        trafficPeriod: p.trafficPeriod,
        isAnnualTotalPool: p.isAnnualTotalPool,
        monthlyEquivalent: p.monthlyEquivalent,
        cnyPerGB
      });
    }
  }
  return rows;
}
