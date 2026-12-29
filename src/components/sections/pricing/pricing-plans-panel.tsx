import { useState } from "react";

import { Button } from "@/components/ui/button";
import { BillingPeriodToggle } from "@/components/sections/pricing/billing-period-toggle";
import {
  AnimatedNumber,
  PricingPriceDisplay,
  planPriceAmountClassName,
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
      <div>
        <PricingPriceDisplay
          period={period}
          displayAmount={getTierDisplayAmount(tier, period)}
          yearlyTotalAmount={period === "yearly" ? tier.yearly : undefined}
          className="text-foreground"
          amountClassName={planPriceAmountClassName}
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

      <BillingPeriodToggle
        period={period}
        onPeriodChange={setPeriod}
        className="mt-8 shrink-0"
      />

      <PricingVolumeSlider
        value={tierIndex}
        onChange={setTierIndex}
        valueLabel={tier.events}
        className="mt-6"
      />

      <div className="mt-auto flex flex-col gap-4 pt-10 xl:flex-row xl:items-center xl:gap-6">
        <Button
          href={signupHref}
          label={trialCtaLabel}
          variant="solid"
          arrow
          className="w-fit shrink-0 px-6"
          data-kobbe-event="Start trial"
          data-kobbe-event-source="pricing"
          data-kobbe-event-plan={`${tier.events} ${period}`}
        />
        <p className="text-muted-foreground min-h-8 text-xs text-pretty xl:max-w-80 xl:text-balance">
          No card required. {formatTierTrialPriceNote(tier, period)}.
          Change plans or cancel anytime.
        </p>
      </div>
    </div>
  );
}

export default PricingPlansPanel;
