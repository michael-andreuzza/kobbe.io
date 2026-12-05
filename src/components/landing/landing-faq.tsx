import { Add01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import type { PricingFaqItem } from "@/components/sections/pricing/pricing-faq-items";
import { landingFaqItems } from "@/components/landing/landing-faq-items";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

/**
 * The FAQ accordion for the landing and the /support/faq page. Items default
 * to landing-faq-items; the FAQ page passes one group at a time. Hairlines sit between questions
 * only, and the plus turns into a cross like the sidebar.
 */
function LandingFaqItem({ item }: { item: PricingFaqItem }) {
  return (
    <AccordionItem value={item.id} className="border-border border-b-0 border-t first:border-t-0">
      <AccordionTrigger className="group text-muted-foreground hover:text-foreground data-panel-open:text-foreground gap-6 py-2.5 text-sm font-normal">
        <span>{item.question}</span>
        <HugeiconsIcon
          icon={Add01Icon}
          size={14}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-200 group-data-panel-open:rotate-45"
          aria-hidden="true"
        />
      </AccordionTrigger>
      <AccordionPanel>
          <p className="text-muted-foreground max-w-md pb-4 text-sm leading-relaxed text-pretty">
          {item.answer}
        </p>
      </AccordionPanel>
    </AccordionItem>
  );
}

export function LandingFaq({
  items = landingFaqItems,
  className,
  headingId,
}: {
  items?: ReadonlyArray<PricingFaqItem>;
  className?: string;
  headingId?: string;
}) {
  return (
    <Accordion
      keepMounted
      className={cn("w-full", className)}
      aria-labelledby={headingId}
    >
      {items.map((item) => (
        <LandingFaqItem key={item.id} item={item} />
      ))}
    </Accordion>
  );
}

export default LandingFaq;
