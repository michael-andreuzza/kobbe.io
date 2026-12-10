import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const APPLY_URL = import.meta.env.DEV
  ? "http://localhost:5173/api/open-source-apply"
  : "https://app.kobbe.io/api/open-source-apply";

type Status =
  { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

const fields = [
  {
    name: "projectName",
    label: "Project name",
    placeholder: "Acme UI",
    wide: false,
  },
  { name: "license", label: "License", placeholder: "MIT", wide: false },
  {
    name: "repositoryUrl",
    label: "Repository URL",
    placeholder: "https://github.com/acme/ui",
    type: "url",
    wide: false,
  },
  {
    name: "website",
    label: "Website (optional)",
    placeholder: "https://acme-ui.dev",
    type: "url",
    optional: true,
    wide: false,
  },
  {
    name: "linkPlacement",
    label: "Where you link to Kobbe",
    placeholder: "README, website footer, docs, or the widget",
    hint: "Add the link or the Powered by Kobbe widget before you apply. We check it during review.",
    wide: true,
  },
  {
    name: "email",
    label: "Email on your Kobbe account",
    placeholder: "you@acme-ui.dev",
    type: "email",
    autoComplete: "email",
    wide: true,
  },
] as const;

/** Sends the application to the app, which emails it to Kobbe with the applicant as reply-to. */
export function OpenSourceApplyForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(APPLY_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      const body = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (response.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      setStatus({
        kind: "error",
        message:
          body?.error ??
          "Something went wrong. Email support@kobbe.io instead.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Couldn't send. Check your connection, or email support@kobbe.io.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status">
        <p className="text-foreground text-sm font-medium">Application sent</p>
        <p className="text-muted-foreground mt-1 max-w-md text-sm text-pretty">
          Thanks. We reply to every application within a few days, from
          support@kobbe.io.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 sm:grid-cols-2"
    >
      {fields.map((field) => (
        <div
          key={field.name}
          className={field.wide ? "space-y-2 sm:col-span-2" : "space-y-2"}
        >
          <Label htmlFor={`oss-${field.name}`}>{field.label}</Label>
          <Input
            id={`oss-${field.name}`}
            name={field.name}
            type={"type" in field ? field.type : "text"}
            autoComplete={"autoComplete" in field ? field.autoComplete : "off"}
            placeholder={field.placeholder}
            required={!("optional" in field)}
            aria-describedby={"hint" in field ? `oss-${field.name}-hint` : undefined}
          />
          {"hint" in field && (
            <p id={`oss-${field.name}-hint`} className="text-muted-foreground text-xs text-pretty">
              {field.hint}
            </p>
          )}
        </div>
      ))}
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="oss-description">What it does</Label>
        <Textarea
          id="oss-description"
          name="description"
          rows={3}
          maxLength={500}
          placeholder="One or two sentences."
          required
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="oss-company">Company</label>
        <input
          id="oss-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <p className="text-muted-foreground text-xs text-pretty sm:col-span-2">
        Already have other sites on your account? The plan covers one site, so use a separate
        account for the project.
      </p>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button
          type="submit"
          label={status.kind === "sending" ? "Sending…" : "Apply"}
          size="sm"
          disabled={status.kind === "sending"}
        />
        {status.kind === "error" ? (
          <p className="text-destructive text-xs" role="alert">
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
