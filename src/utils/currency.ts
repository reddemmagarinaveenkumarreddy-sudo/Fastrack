import type { CurrencyCode, MarketConfig, MarketCountry } from "../types/automotive";

export const MARKETS: Record<MarketCountry, MarketConfig> = {
  India: {
    country: "India",
    currency: "INR",
    symbol: "₹",
    roadTaxPct: 14,
    insurancePct: 3.6,
    fuelPricePerLitre: 103, // INR/L petrol avg
    electricityPerKwh: 8.5, // INR/kWh domestic/charging avg
  },
  "United States": {
    country: "United States",
    currency: "USD",
    symbol: "$",
    roadTaxPct: 7.5,
    insurancePct: 3.2,
    fuelPricePerLitre: 0.95, // ~$3.60/gal
    electricityPerKwh: 0.17,
  },
  Germany: {
    country: "Germany",
    currency: "EUR",
    symbol: "€",
    roadTaxPct: 19,
    insurancePct: 2.9,
    fuelPricePerLitre: 1.78,
    electricityPerKwh: 0.38,
  },
  "United Kingdom": {
    country: "United Kingdom",
    currency: "GBP",
    symbol: "£",
    roadTaxPct: 20,
    insurancePct: 3.5,
    fuelPricePerLitre: 1.46,
    electricityPerKwh: 0.26,
  },
  Japan: {
    country: "Japan",
    currency: "JPY",
    symbol: "¥",
    roadTaxPct: 10,
    insurancePct: 2.5,
    fuelPricePerLitre: 175,
    electricityPerKwh: 31,
  },
  "United Arab Emirates": {
    country: "United Arab Emirates",
    currency: "AED",
    symbol: "AED ",
    roadTaxPct: 5,
    insurancePct: 2.8,
    fuelPricePerLitre: 2.9,
    electricityPerKwh: 0.38,
  },
};

const USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  INR: 84.5,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 152,
  AED: 3.67,
};

export function formatINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakh`;
  }
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatCurrencyAmount(amountUSD: number, currency: CurrencyCode, exactINR?: number | null): string {
  if (currency === "INR") {
    if (typeof exactINR === "number" && exactINR > 0) {
      return formatINR(exactINR);
    }
    // Import/CBU equivalent estimate if not locally priced
    return formatINR(amountUSD * USD_RATES.INR);
  }
  const converted = amountUSD * USD_RATES[currency];
  if (currency === "JPY") {
    return `¥${Math.round(converted).toLocaleString("en-US")}`;
  }
  if (currency === "AED") {
    return `AED ${Math.round(converted).toLocaleString("en-US")}`;
  }
  const sym = currency === "EUR" ? "€" : currency === "GBP" ? "£" : "$";
  return `${sym}${Math.round(converted).toLocaleString("en-US")}`;
}

export function formatRange(
  rangeUSD: [number, number],
  rangeINR: [number, number],
  currency: CurrencyCode
): string {
  if (currency === "INR") {
    return `${formatINR(rangeINR[0])} – ${formatINR(rangeINR[1])}`;
  }
  return `${formatCurrencyAmount(rangeUSD[0], currency)} – ${formatCurrencyAmount(rangeUSD[1], currency)}`;
}
