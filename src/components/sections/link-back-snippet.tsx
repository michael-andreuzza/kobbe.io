import { useState } from "react";

import { Button } from "@/components/ui/button";

const SNIPPET = "Analytics by [Kobbe](https://kobbe.io)";

/** The Markdown line open source projects paste into their README for the link back. */
export function LinkBackSnippet() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked; the line is still selectable.
    }
  }

  return (
    <div className="bg-muted-surface flex items-center justify-between gap-4 rounded-md py-2 pr-2 pl-4">
      <code className="text-foreground min-w-0 truncate font-mono text-sm">{SNIPPET}</code>
      <Button
        label={copied ? "Copied" : "Copy"}
        variant="ghost"
        size="xs"
        onClick={copy}
        aria-label="Copy the link back line"
      />
    </div>
  );
}
