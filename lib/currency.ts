export type CurrencyCode = "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "NGN" | "AED";

export type CurrencyConfig = {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateVsUSD: number; // 1 USD in target currency
  decimals: number;
};

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rateVsUSD: 1.0, decimals: 2 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rateVsUSD: 0.92, decimals: 2 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rateVsUSD: 0.78, decimals: 2 },
  CAD: { code: "CAD", symbol: "CA$", name: "Canadian Dollar", rateVsUSD: 1.35, decimals: 2 },
  AUD: { code: "AUD", symbol: "A$", name: "Australian Dollar", rateVsUSD: 1.50, decimals: 2 },
  NGN: { code: "NGN", symbol: "₦", name: "Nigerian Naira", rateVsUSD: 1500.0, decimals: 0 },
  AED: { code: "AED", symbol: "AED ", name: "UAE Dirham", rateVsUSD: 3.67, decimals: 2 },
};

/**
 * Detect default currency from browser locale or timezone
 */
export function detectUserCurrency(): CurrencyCode {
  if (typeof window === "undefined") return "USD";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = navigator.language || "";

    if (tz.includes("Lagos") || tz.includes("Africa/Lagos") || lang.includes("ng")) return "NGN";
    if (tz.includes("London") || lang.includes("GB") || lang.includes("gb")) return "GBP";
    if (tz.includes("Paris") || tz.includes("Berlin") || tz.includes("Europe")) return "EUR";
    if (tz.includes("Toronto") || tz.includes("Vancouver") || lang.includes("CA")) return "CAD";
    if (tz.includes("Sydney") || tz.includes("Melbourne") || lang.includes("AU")) return "AUD";
    if (tz.includes("Dubai")) return "AED";
  } catch {
    // Fallback to USD
  }
  return "USD";
}

/**
 * Convert USD amount to target currency & format string
 */
export function formatCurrency(amountUSD: number, code: CurrencyCode = "USD"): string {
  const config = CURRENCIES[code] || CURRENCIES.USD;
  const converted = amountUSD * config.rateVsUSD;

  if (config.decimals === 0) {
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }

  // Handle small overage amounts like $0.05 or $0.19
  if (amountUSD < 1) {
    return `${config.symbol}${converted.toFixed(2)}`;
  }

  return `${config.symbol}${Math.round(converted).toLocaleString()}`;
}
