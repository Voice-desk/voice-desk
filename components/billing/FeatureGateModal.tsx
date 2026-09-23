"use client";

import { ArrowRight, Lock, Sparkles, X } from "lucide-react";
import { formatCurrency, CurrencyCode } from "@/lib/currency";

type FeatureGateModalProps = {
  isOpen: boolean;
  onClose: () => void;
  featureName: string;
  featureDescription?: string;
  requiredPlan?: string;
  requiredPlanPriceUSD?: number;
  currency?: CurrencyCode;
  onUpgrade?: () => void;
};

export default function FeatureGateModal({
  isOpen,
  onClose,
  featureName,
  featureDescription = "Unlock this power feature by upgrading your workspace subscription.",
  requiredPlan = "Grow (Popular)",
  requiredPlanPriceUSD = 349,
  currency = "USD",
  onUpgrade,
}: FeatureGateModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-5 border border-[#dedfe6]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid size-8 place-items-center rounded-xl bg-[#f0f1f6] text-[#62646e] hover:bg-[#e4e5ee]"
          aria-label="Close modal"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-amber-500/15 text-amber-600 border border-amber-500/30">
            <Lock className="size-6" />
          </span>
          <div>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
              Premium Add-on Feature
            </span>
            <h3 className="font-display text-lg font-bold text-[#202024]">{featureName}</h3>
          </div>
        </div>

        <p className="text-sm text-[#62646e] leading-relaxed">
          {featureDescription}
        </p>

        <div className="rounded-2xl bg-[#f7f7fa] p-4 border border-[#e5e6f0] space-y-1">
          <p className="text-xs font-bold text-[#7073aa] uppercase flex items-center gap-1.5">
            <Sparkles className="size-3.5" /> Required Plan
          </p>
          <p className="font-bold text-base text-[#202024]">
            {requiredPlan} — {formatCurrency(requiredPlanPriceUSD, currency)}/mo
          </p>
          <p className="text-xs text-[#73757f]">
            Includes 1,000 monthly call minutes and 80% lower overage rates.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button onClick={onClose} className="secondary-button text-xs py-2 px-4">
            Maybe Later
          </button>
          <button
            onClick={() => {
              onClose();
              if (onUpgrade) onUpgrade();
            }}
            className="primary-button text-xs py-2 px-4 gap-2"
          >
            Upgrade Workspace <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
