import { useState, type ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowDownRight01Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import type { DocsNavLink } from "@/lib/docs-navigation";
import {
  APP_DEMO_URL,
  APP_SIGNIN_URL,
  APP_SIGNUP_URL,
} from "@/lib/site-mega-menu";
import type { SiteMenuSection } from "@/lib/site-menu-columns";
import { cn } from "@/lib/utils";

type SiteMobileMenuProps = {
  /** The desktop mega menu columns, rendered as stacked sections. */
  columns: SiteMenuSection[];
  /** Docs groups, listed first on docs pages. */
  docsNav?: { category: string; items: DocsNavLink[] }[];
  /** Logo mark rendered inside the chip (slotted from Astro). */
  children?: ReactNode;
};

const sectionTitle =
  "text-muted-foreground text-xs font-medium tracking-wide uppercase";

/**
 * Mobile navigation, mirroring the desktop pills: a brand pill (logo chip +
 * Menu trigger) on the left and a Pricing / Sign in / Start free pill on the
 * right. Menu opens a full-height sheet with the same sections as the desktop
 * mega menu, plus the docs groups on docs pages.
 */
export function SiteMobileMenu({
  columns,
  docsNav,
  children,
}: SiteMobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <div className="bg-muted-surface flex items-center gap-1 rounded-lg p-1 text-sm">
          <a
            href="/"
            className="bg-surface flex size-8 items-center justify-center rounded-md shadow-xs"
            aria-label="Kobbe home"
          >
            {children}
          </a>
          <Dialog.Trigger className="text-foreground py-1.5 pr-2.5 pl-1.5 font-medium transition-opacity outline-none hover:opacity-70">
            Menu
          </Dialog.Trigger>
        </div>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-100 bg-black/20 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            className={cn(
              "bg-background text-foreground ring-border fixed inset-x-2 top-2 bottom-2 z-101 flex flex-col overflow-hidden rounded-lg shadow-lg ring-1 outline-none",
              "transition-[opacity,transform] duration-150 data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none",
            )}
          >
            <div className="border-border flex items-center justify-between border-b px-5 py-3">
              <Dialog.Title className="text-foreground text-sm font-medium">
                Menu
              </Dialog.Title>
              <Dialog.Close
                className="text-muted-foreground hover:text-foreground -mr-1.5 rounded-md p-1.5 transition-colors outline-none"
                aria-label="Close menu"
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Dialog.Close>
            </div>

            <nav
              aria-label="Site navigation"
              className="divide-border flex flex-col divide-y overflow-y-auto overscroll-contain"
            >
              <div className="grid grid-cols-2 gap-x-8 p-5">
                <a
                  href="/pricing"
                  onClick={close}
                  className="text-foreground py-1 text-sm font-medium transition-opacity hover:opacity-70"
                >
                  Pricing
                </a>
                <a
                  href={APP_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  data-kobbe-event="Live demo"
                  data-kobbe-event-source="mobile-menu"
                  className="text-foreground flex items-center gap-1 py-1 text-sm font-medium transition-opacity hover:opacity-70"
                >
                  Live demo
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </div>

              {docsNav?.map((group) => (
                <div key={group.category} className="p-5">
                  <p className={sectionTitle}>{group.category}</p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
                    {group.items.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={close}
                          aria-current={link.isActive ? "page" : undefined}
                          className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground flex items-center gap-2 text-sm transition-colors aria-[current=page]:font-medium"
                        >
                          {link.logo ? (
                            <img
                              src={link.logo.src}
                              alt=""
                              width={16}
                              height={16}
                              loading="lazy"
                              className="size-4 shrink-0 rounded-[20%] object-contain"
                            />
                          ) : null}
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {columns.map((section) => (
                <div key={section.id} className="p-5">
                  {section.seeAllHref ? (
                    <a
                      href={section.seeAllHref}
                      onClick={close}
                      className={cn(
                        sectionTitle,
                        "hover:text-foreground flex items-center justify-between gap-3 transition-colors",
                      )}
                    >
                      {section.title}
                      <HugeiconsIcon
                        icon={ArrowDownRight01Icon}
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <p className={sectionTitle}>{section.title}</p>
                  )}
                  <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={close}
                          className="text-foreground flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
                        >
                          {link.logo ? (
                            <img
                              src={link.logo.src}
                              alt=""
                              width={16}
                              height={16}
                              loading="lazy"
                              className="size-4 shrink-0 rounded-[20%] object-contain"
                            />
                          ) : null}
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <div className="bg-muted-surface flex items-center gap-1 rounded-lg p-1 text-sm">
        <a
          href="/pricing"
          className="text-foreground py-1.5 pr-1.5 pl-2.5 font-medium transition-opacity hover:opacity-70"
        >
          Pricing
        </a>
        <a
          href={APP_SIGNIN_URL}
          className="text-foreground px-1.5 py-1.5 font-medium transition-opacity hover:opacity-70"
        >
          Sign in
        </a>
        <Button
          href={APP_SIGNUP_URL}
          label="Start free"
          variant="solid"
          size="xs"
          data-kobbe-event="Start trial"
          data-kobbe-event-source="nav"
        />
      </div>
    </div>
  );
}

export default SiteMobileMenu;
