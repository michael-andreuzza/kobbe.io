import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BillingPeriodToggle } from "./billing-period-toggle";
import { PricingPriceDisplay } from "./pricing-price-display";
import {
  buildSignupHref,
  defaultPricingTierIndex,
  formatYearlyBillingBreakdownLabel,
  pricingTiers,
  pricingTrialDays,
  simplifiedPricingFeatures,
  type BillingPeriod,
} from "./pricing-tiers";

const appBaseUrl = "https://app.kobbe.io";
const highlights = simplifiedPricingFeatures.slice(0, 6);

/**
 * Pricing page hero card: pick a monthly event volume on the left, see the
 * one price for it on the right, and start the trial on that tier.
 */
export function PricingPicker() {
  const [index, setIndex] = useState<number>(defaultPricingTierIndex);
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const tier = pricingTiers[index];

  return (
    <div className="bg-background shadow-panel-lifted col-span-full grid overflow-hidden rounded-lg md:grid-cols-5">
      <div className="p-5 sm:p-6 md:col-span-3">
        <label htmlFor="pricing-events" className="text-muted-foreground text-sm">
          How many events do you track a month?
        </label>
        <p className="text-foreground font-display mt-1 text-2xl font-medium tracking-tight tabular-nums">
          {tier.events} events
        </p>
        <input
          id="pricing-events"
          type="range"
          min={0}
          max={pricingTiers.length - 1}
          step={1}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
          aria-valuetext={`${tier.events} events a month`}
          className="accent-foreground mt-6 w-full cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-xs tabular-nums">
          {pricingTiers.map((entry, entryIndex) => (
            <button
              key={entry.key}
              type="button"
              tabIndex={-1}
              onClick={() => setIndex(entryIndex)}
              className={cn(
                "cursor-pointer transition-colors",
                entryIndex === index
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {entry.events}
            </button>
          ))}
        </div>
        <ul
          className="border-border mt-6 grid gap-x-6 gap-y-2.5 border-t pt-6 sm:grid-cols-2"
          role="list"
        >
          {highlights.map((feature) => (
            <li
              key={feature}
              className="text-foreground before:bg-muted-foreground flex items-center gap-2 text-sm before:size-1 before:shrink-0 before:rounded-full before:content-['']"
            >
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-muted-surface flex flex-col justify-between gap-8 p-5 sm:p-6 md:col-span-2">
        <BillingPeriodToggle period={period} onPeriodChange={setPeriod} />
        <div>
          <PricingPriceDisplay
            period={period}
            displayAmount={tier.monthly}
            yearlyTotalAmount={tier.yearly}
            amountClassName="text-4xl sm:text-5xl"
          />
          <p className="text-muted-foreground mt-1 text-xs">
            {period === "monthly"
              ? "Billed monthly, plus local taxes."
              : `${formatYearlyBillingBreakdownLabel(tier)}, plus local taxes.`}
          </p>
        </div>
        <div>
          <Button
            label={`Start free for ${pricingTrialDays} days`}
            href={buildSignupHref(appBaseUrl, tier.key, period)}
            arrow
            block
            data-kobbe-event="Start trial"
            data-kobbe-event-source="pricing-picker"
          />
          <p className="text-muted-foreground mt-2 text-xs">
            No credit card needed. Change or cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PricingPicker;
