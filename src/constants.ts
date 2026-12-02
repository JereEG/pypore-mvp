export const BUSINESS_CONTACT = {
  email: 'jeremiasgonzalez7464@gmail.com',
  investorMailto:
    'mailto:jeremiasgonzalez7464@gmail.com?subject=Pypor%C3%A9%20%E2%80%94%20Piloto%20Comercial%20%2F%20Inversi%C3%B3n',
  pilotMailto:
    'mailto:jeremiasgonzalez7464@gmail.com?subject=Pypor%C3%A9%20%E2%80%94%20Solicitud%20de%20Piloto%20en%20Campo',
  founderLinkedIn: 'https://www.linkedin.com/in/jereeg',
} as const;

export const BUSINESS_PRICING = {
  producerPriceUsd: 0,
  b2bMonthlyLicenseUsd: 200,
  perCertifiedAnimalUsd: 1.5,
  networkCostPerAnimalMaxUsd: 0.01,
  sealUnitCostUsd: 0.0004,
} as const;

const fixedMonthlyRevenueUsd = 3 * BUSINESS_PRICING.b2bMonthlyLicenseUsd;
const monthlyCertifiedHeads = 2000;
const variableMonthlyRevenueUsd = monthlyCertifiedHeads * BUSINESS_PRICING.perCertifiedAnimalUsd;

export const ILLUSTRATIVE_PROJECTION = {
  meatpackersCount: 3,
  monthlyCertifiedHeads,
  fixedMonthlyRevenueUsd,
  variableMonthlyRevenueUsd,
  grossMonthlyRevenueUsd: fixedMonthlyRevenueUsd + variableMonthlyRevenueUsd,
} as const;

const exportContainerValueUsd = 120000;
const headsPerExportContainer = 120;
const certificationCostPerContainerUsd =
  headsPerExportContainer * BUSINESS_PRICING.perCertifiedAnimalUsd;
const costSharePercent = (certificationCostPerContainerUsd / exportContainerValueUsd) * 100;

export const CLIENT_ROI_ESTIMATE = {
  exportContainerValueUsd,
  headsPerExportContainer,
  certificationCostPerContainerUsd,
  costShareOfContainerPercent: `${costSharePercent.toFixed(2).replace('.', ',')}%`,
} as const;

export const MARKET_BENCHMARKS = {
  argentinaCattleStock: '52M+',
  visecRegisteredProducers: '1.018',
  eudrRegulationCode: 'Reglamento UE 1115/2023 (EUDR)',
  visecResolution: 'Res. SAGyP N° 50/2024',
  eudrLaunchWindow: 'Dic 2026',
} as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: amount < 1 ? 4 : 2,
  }).format(amount);
}
