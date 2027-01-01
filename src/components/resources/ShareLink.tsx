"use client";

import { useState } from "react";

export function ShareLink({ path, title }: { path: string; title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const share = async () => {
    const url = window.location.origin + (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <div>
      <p className="label mb-3">Share</p>
      <button type="button" onClick={share} className="focus-ring chip hover:text-ink">
        {state === "copied" ? "Link copied" : state === "error" ? "Copy failed" : "Copy article link"}
      </button>
      <span className="sr-only" aria-live="polite">{state === "copied" ? "Link copied to clipboard" : ""}</span>
    </div>
  );
}
