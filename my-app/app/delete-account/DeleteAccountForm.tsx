"use client";

import { useState } from "react";
import { LEGAL } from "../_lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "deleted" }
  | { kind: "error"; message: string };

type LoginRequest = { email: string; password: string };


export default function DeleteAccountForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const request: LoginRequest = {
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("password") ?? ""),
    };

    setStatus({ kind: "sending" });

    let res: Response;
    try {
      res = await fetch(LEGAL.deletionEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(request),
      });
    } catch {
      // Network error, API offline, DNS failure or CORS rejection.
      setStatus({
        kind: "error",
        message:
          "We couldn't reach our server. Please check your connection and try again in a few minutes.",
      });
      return;
    }

    if (res.ok) {
      form.reset();
      setStatus({ kind: "deleted" });
      return;
    }

    switch (res.status) {
      case 400:
        setStatus({ kind: "error", message: await validationMessage(res) });
        break;
      case 401:
        setStatus({
          kind: "error",
          message: "The email or password is incorrect. Nothing was deleted.",
        });
        break;
      case 429:
        setStatus({
          kind: "error",
          message: "Too many attempts. Please wait a few minutes and try again.",
        });
        break;
      default:
        setStatus({
          kind: "error",
          message: `Something went wrong on our side (error ${res.status}). Your account was not deleted. Please try again later.`,
        });
    }
  }

  if (status.kind === "deleted") {
    return (
      <Notice tone="ok">
        <strong>Your account has been deleted.</strong> Your words, lists and
        progress have been removed. You can uninstall the app now.
      </Notice>
    );
  }

  const field =
    "mt-2 w-full rounded-xl border border-snow/15 bg-forest-deep/60 px-4 py-3 text-snow placeholder:text-snow/35 outline-none transition-colors focus:border-mint";
  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5">
      <label className="block">
        <span className="text-sm font-semibold text-snow">Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-snow">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>

      <label className="flex items-start gap-3 text-sm">
        <input name="confirm" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#7ef0b4]" />
        <span>
          I understand that deleting my account permanently removes my saved
          words, lists, progress and streaks, and that this cannot be undone.
        </span>
      </label>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center gap-2 rounded-full bg-[#e5484d] px-7 py-3 font-semibold text-white transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-[#d13438] disabled:opacity-60"
      >
        {sending ? "Deleting…" : "Delete my account"}
      </button>

      {status.kind === "error" && <Notice tone="error">{status.message}</Notice>}
    </form>
  );
}

/** Turns an ASP.NET 400 (ValidationProblemDetails) into a readable sentence. */
async function validationMessage(res: Response): Promise<string> {
  const fallback = "Please enter a valid email address and your password.";
  try {
    const problem = (await res.json()) as { errors?: Record<string, string[]> };
    const messages = Object.values(problem.errors ?? {}).flat();
    return messages.length ? messages.join(" ") : fallback;
  } catch {
    return fallback;
  }
}

function Notice({ tone, children }: { tone: "ok" | "error"; children: React.ReactNode }) {
  const color =
    tone === "ok" ? "border-mint/40 bg-mint/10" : "border-[#e5484d]/50 bg-[#e5484d]/10";
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-5 py-4 text-snow ${color}`}>
      {children}
    </p>
  );
}
