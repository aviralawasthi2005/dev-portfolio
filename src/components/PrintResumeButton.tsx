"use client";

import React from "react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-bg transition-colors hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      Save as PDF / Print
    </button>
  );
}
