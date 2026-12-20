import { useState } from "react";

import { Button } from "@/components/ui/button";
import { playUiSound } from "@/lib/ui-sounds";
import {
  AnimatedNumber,
  PricingPriceDisplay,
} from "@/components/sections/pricing/pricing-price-display";
import { PricingVolumeSlider } from "@/components/sections/pricing/pricing-volume-slider";
import { cn } from "@/lib/utils";
import {
  buildSignupHref,
  formatTierBillingPeriodLabel,
  formatTierTrialPriceNote,
  formatYearlyBillingBreakdownLabel,
  getTierDisplayAmount,
  pricingTiers,
  pricingTrialDays,
  yearlyBillingSavingsLabel,
  type BillingPeriod,
} from "@/components/sections/pricing/pricing-tiers";

export function PricingPlansPanel({
  appBaseUrl = "https://app.kobbe.io",
  className,
}: {
  appBaseUrl?: string;
  className?: string;
}) {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [tierIndex, setTierIndex] = useState(0);

  const tier = pricingTiers[tierIndex]!;
  const signupHref = buildSignupHref(appBaseUrl, tier.key, period);
  const trialCtaLabel = `Start free for ${pricingTrialDays} days`;

  const periods: { key: BillingPeriod; label: string }[] = [
    { key: "monthly", label: "Monthly" },
    { key: "yearly", label: "Yearly" },
  ];

  return (
    <div className={cn("flex min-w-0 flex-1 flex-col", className)}>
      <div className="flex flex-wrap items-center gap-3">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="bg-background inline-flex rounded-full p-1"
        >
          {periods.map((option) => (
            <button
              key={option.key}
              type="button"
              role="radio"
              aria-checked={period === option.key}
              onClick={() => {
                if (option.key === period) return;
                playUiSound(option.key === "yearly" ? "toggle-on" : "toggle-off");
                setPeriod(option.key);
              }}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                period === option.key
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="text-muted-foreground text-xs">
          {yearlyBillingSavingsLabel} on yearly
        </span>
      </div>

      <div className="mt-10">
        <PricingPriceDisplay
          period={period}
          displayAmount={getTierDisplayAmount(tier, period)}
          yearlyTotalAmount={period === "yearly" ? tier.yearly : undefined}
          className="text-foreground"
          amountClassName="pr-1 text-4xl sm:text-5xl tracking-tight"
        />
        <p className="text-muted-foreground mt-1 text-sm">
          For{" "}
          <AnimatedNumber
            value={tier.eventsCount}
            format={{ notation: "compact" }}
            className="text-foreground font-medium tabular-nums"
          />{" "}
          events a month,{" "}
          {period === "monthly"
            ? formatTierBillingPeriodLabel(period).toLowerCase()
            : formatYearlyBillingBreakdownLabel(tier).toLowerCase()}
        </p>
      </div>

      <PricingVolumeSlider
        value={tierIndex}
        onChange={setTierIndex}
        valueLabel={tier.events}
        className="mt-8"
      />

      <div className="mt-auto flex flex-col gap-4 pt-10">
        <p className="text-muted-foreground text-xs text-balance">
          No card required. {formatTierTrialPriceNote(tier, period)}.
          Change plans or cancel anytime.
        </p>
        <Button
          href={signupHref}
          label={trialCtaLabel}
          variant="solid"
          arrow
          className="w-fit px-6"
          data-kobbe-event="Start trial"
          data-kobbe-event-source="pricing"
          data-kobbe-event-plan={`${tier.events} ${period}`}
        />
      </div>
    </div>
  );
}

export default PricingPlansPanel;
