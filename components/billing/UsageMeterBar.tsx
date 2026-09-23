"use client";

import { AlertTriangle, CheckCircle2, Zap } from "lucide-react";
import { formatCurrency, CurrencyCode } from "@/lib/currency";

type UsageMeterBarProps = {
  usedMinutes: number;
  includedMinutes: number;
  overageRateUSD: number;
  currency: CurrencyCode;
  planName: string;
};

export default function UsageMeterBar({
  usedMinutes,
  includedMinutes,
  overageRateUSD,
  currency,
  planName,
}: UsageMeterBarProps) {
  const percentage = Math.min(100, Math.round((usedMinutes / (includedMinutes || 1)) * 100));
  const remaining = Math.max(0, includedMinutes - usedMinutes);
  const isHighUsage = percentage >= 80;
  const isOverLimit = usedMinutes > includedMinutes;

  return (
    <div className="rounded-3xl border border-[#dedfe6] bg-white p-5 space-y-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#7073aa] flex items-center gap-1.5">
            <Zap className="size-4 text-[#7073aa]" /> Monthly Call Usage ({planName})
          </p>
          <p className="font-display text-xl font-bold text-[#202024] mt-0.5">
            {usedMinutes.toLocaleString()} / {includedMinutes.toLocaleString()} <span className="text-xs font-normal text-[#73757f]">minutes used ({percentage}%)</span>
          </p>
        </div>

        <div className="text-right">
          {isOverLimit ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700">
              <AlertTriangle className="size-3.5" /> Overage Rate: {formatCurrency(overageRateUSD, currency)}/min
            </span>
          ) : (
            <span className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold ${
              isHighUsage
                ? "bg-amber-50 border border-amber-200 text-amber-800"
                : "bg-emerald-50 border border-emerald-200 text-emerald-800"
            }`}>
              <CheckCircle2 className="size-3.5" /> {remaining.toLocaleString()} mins remaining
            </span>
          )}
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#f0f1f6] p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOverLimit
              ? "bg-gradient-to-r from-amber-500 to-rose-500"
              : isHighUsage
              ? "bg-gradient-to-r from-[#7073aa] to-amber-500"
              : "bg-gradient-to-r from-[#7073aa] to-[#8588bf]"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {isHighUsage && !isOverLimit && (
        <p className="text-xs text-amber-800 font-medium">
          ⚠️ You have used {percentage}% of your plan allowance. Extra minutes will bill at {formatCurrency(overageRateUSD, currency)}/min or upgrade to <strong>Grow</strong> for 1,000 mins.
        </p>
      )}

      {isOverLimit && (
        <p className="text-xs text-rose-700 font-medium">
          🚨 Plan allowance exceeded by {(usedMinutes - includedMinutes).toLocaleString()} mins. Additional usage is being billed at {formatCurrency(overageRateUSD, currency)}/min.
        </p>
      )}
    </div>
  );
}
