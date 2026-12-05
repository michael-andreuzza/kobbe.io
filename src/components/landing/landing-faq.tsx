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
 * Landing-only copy of the FAQ accordion. Items come from landing-faq-items
 * (pre-signup questions plus a few shared billing ones), and the classes here
 * are free to diverge from the docs version.
 */
function LandingFaqItem({ item }: { item: PricingFaqItem }) {
  return (
    <AccordionItem value={item.id} className="last:border-b">
      <AccordionTrigger className="group text-muted-foreground hover:text-foreground data-panel-open:text-foreground gap-6 py-2.5 text-sm font-normal">
        <span>{item.question}</span>
        <span aria-hidden className="text-xs group-data-panel-open:hidden">
          +
        </span>
        <span aria-hidden className="hidden text-xs group-data-panel-open:inline">
          −
        </span>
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
  className,
  headingId,
}: {
  className?: string;
  headingId?: string;
}) {
  return (
    <Accordion
      keepMounted
      className={cn("border-border w-full border-t", className)}
      aria-labelledby={headingId}
    >
      {landingFaqItems.map((item) => (
        <LandingFaqItem key={item.id} item={item} />
      ))}
    </Accordion>
  );
}

export default LandingFaq;
