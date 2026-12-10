export type MarketCountry =
  | "India"
  | "United States"
  | "Germany"
  | "United Kingdom"
  | "Japan"
  | "United Arab Emirates";

export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP" | "JPY" | "AED";

export interface MarketConfig {
  country: MarketCountry;
  currency: CurrencyCode;
  symbol: string;
  roadTaxPct: number;
  insurancePct: number;
  fuelPricePerLitre: number; // in local currency
  electricityPerKwh: number; // in local currency
}

export interface CarVariant {
  name: string;
  powertrain: string;
  transmission: string;
  /** Verified base price in INR (if officially sold in India) or null if not officially sold */
  priceINR: number | null;
  /** Verified base price in USD (MSRP or global equivalent) */
  priceUSD: number;
  priceStatus: "Verified" | "Estimate";
}

export interface CountryPriceComparison {
  country: MarketCountry;
  currency: CurrencyCode;
  basePriceDisplay: string;
  estimatedOnRoadDisplay: string;
  status: "Verified" | "Estimate";
  note: string;
}

export interface CarModel {
  id: string;
  brand: string;
  model: string;
  category:
    | "Sedan"
    | "SUV"
    | "Hatchback"
    | "Sports & GT"
    | "Supercar & Hypercar"
    | "Luxury"
    | "Electric";
  fuelCategory: "Petrol" | "Diesel" | "Hybrid" | "Electric" | "Multi-Powertrain";
  manufacturingCountry: string;
  headquartersCountry: string;
  launchYear: number;
  modelYear: number;
  generations: string[];
  heroImage?: string;
  summary: string;
  variants: CarVariant[];
  engine: {
    code: string;
    type: string;
    layout: string;
    displacementCC: number | null;
    displacementLabel: string;
    cylinders: string;
    aspiration: string;
    horsepowerHP: number;
    torqueNm: number;
    peakRpm: string;
    transmission: string;
    drivetrain: string;
  };
  performance: {
    zeroToHundredSec: number;
    topSpeedKmh: number;
    efficiencyLabel: string;
    efficiencyStandard: string;
    fuelTankOrBattery: string;
  };
  features: string[];
  safety: {
    rating: string;
    agency: string;
    airbags: string;
    adas: string;
  };
  costs: {
    exShowroomINR: number | null;
    msrpUSD: number;
    priceStatus: "Verified" | "Estimate";
    countryPrices: CountryPriceComparison[];
    usedValue3YrPct: number;
    engineReplacementUSD: [number, number];
    engineReplacementINR: [number, number];
    annualMaintenanceUSD: [number, number];
    annualMaintenanceINR: [number, number];
    tyreSetUSD: number;
    tyreSetINR: number;
    batteryReplacementUSD: number;
    batteryReplacementINR: number;
    warrantyStandard: string;
  };
  source: string;
  lastUpdated: string;
}

export interface EngineTypeGuide {
  id: string;
  name: string;
  category: "Combustion Cycle" | "Cylinder Layout" | "Induction" | "Electrified";
  tagline: string;
  howItWorksSimple: string;
  howItWorksAdvanced: string;
  cylinders: string;
  displacementRange: string;
  horsepowerRange: string;
  torqueRange: string;
  rpmRange: string;
  fuelConsumption: string;
  advantages: string[];
  disadvantages: string[];
  commonApplications: string[];
  benchmarkExample: string;
  diagramType: "four-stroke" | "v-engine" | "boxer" | "rotary" | "turbo" | "hybrid" | "electric";
}

export interface EngineComponentGuide {
  id: string;
  name: string;
  subsystem: "Combustion Core" | "Valvetrain & Ignition" | "Induction & Fuel" | "Thermal & Oil" | "Drivetrain";
  roleSummary: string;
  howItWorks: string;
  failureSymptoms: string[];
  replacementCostINR: string;
  replacementCostUSD: string;
  costStatus: "Estimate";
  maintenanceNote: string;
}

export interface EducationTopic {
  id: string;
  title: string;
  subtitle: string;
  readingTime: string;
  simpleSummary: string;
  keyPrinciples: Array<{ title: string; detail: string }>;
  realWorldExamples: string[];
  maintenanceTips: string[];
  diagramKind:
    | "powertrain-flow"
    | "engine-cycle"
    | "gearbox-ratios"
    | "braking-abs"
    | "suspension-geometry"
    | "steering-rack"
    | "ev-architecture"
    | "hybrid-split"
    | "maintenance-schedule";
}

export interface GroundingSource {
  title: string;
  url: string;
}
