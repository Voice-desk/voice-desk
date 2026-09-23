"use client";

import { Globe } from "lucide-react";
import { CURRENCIES, CurrencyCode } from "@/lib/currency";

type CurrencySelectorProps = {
  value: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
  className?: string;
};

export default function CurrencySelector({ value, onChange, className = "" }: CurrencySelectorProps) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-xl bg-white border border-[#dcdde8] px-3 py-1.5 text-xs shadow-sm ${className}`}>
      <Globe className="size-3.5 text-[#7073aa]" />
      <span className="font-bold text-[#202024]">Currency:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className="bg-transparent font-bold text-[#7073aa] focus:outline-none cursor-pointer"
      >
        {Object.values(CURRENCIES).map((c) => (
          <option key={c.code} value={c.code}>
            {c.symbol} {c.code} ({c.name})
          </option>
        ))}
      </select>
    </div>
  );
}
