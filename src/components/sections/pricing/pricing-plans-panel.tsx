import { useState } from "react";

import { Button } from "@/components/ui/button";
import { BillingPeriodToggle } from "@/components/sections/pricing/billing-period-toggle";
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

  return (
    <div className={cn("flex min-w-0 flex-1 flex-col", className)}>
      <BillingPeriodToggle
        period={period}
        onPeriodChange={setPeriod}
        className="shrink-0"
      />

      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-foreground text-2xl font-medium tracking-tight">
            <AnimatedNumber
              value={tier.eventsCount}
              format={{ notation: "compact" }}
              className="tabular-nums"
            />
          </p>
          <p className="text-muted-foreground mt-1 text-xs">Events per month</p>
        </div>
        <div className="flex flex-col items-end">
          <PricingPriceDisplay
            period={period}
            displayAmount={getTierDisplayAmount(tier, period)}
            yearlyTotalAmount={period === "yearly" ? tier.yearly : undefined}
            className="text-foreground text-sm font-medium"
            amountClassName="pr-1 text-2xl tracking-tight"
          />
          <p className="text-muted-foreground mt-1 text-xs">
            {period === "monthly"
              ? formatTierBillingPeriodLabel(period)
              : formatYearlyBillingBreakdownLabel(tier)}
          </p>
        </div>
      </div>

      <PricingVolumeSlider
        value={tierIndex}
        onChange={setTierIndex}
        valueLabel={tier.events}
        className="mt-6"
      />

      <div className="mt-auto pt-8">
        <p className="text-muted-foreground mb-4 text-xs text-balance">
          No card required. {formatTierTrialPriceNote(tier, period)}.
          Change plans or cancel anytime.
        </p>
        <Button
          href={signupHref}
          label={trialCtaLabel}
          variant="solid"
          size="lg"
          block
          arrow
          data-kobbe-event="Start trial"
          data-kobbe-event-source="pricing"
          data-kobbe-event-plan={`${tier.events} ${period}`}
        />
      </div>
    </div>
  );
}

export default PricingPlansPanel;
