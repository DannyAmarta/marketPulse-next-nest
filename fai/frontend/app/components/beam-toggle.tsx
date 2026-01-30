"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "mp:beam_enabled";

export function BeamToggle() {
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        // default on
        localStorage.setItem(STORAGE_KEY, "1");
        setEnabled(true);
      } else {
        setEnabled(raw === "1");
      }
    } catch {
      setEnabled(true);
    }
  }, []);

  const toggle = () => {
    try {
      const next = !enabled;
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      setEnabled(next);
      // dispatch a simple event so any listener can react
      window.dispatchEvent(new CustomEvent("mp:beam:toggle", { detail: { enabled: next } }));
    } catch {
      setEnabled((v) => !v);
    }
  };

  if (enabled === null) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      className={`text-[11px] rounded-full px-3 py-1 border ${
        enabled ? "border-emerald-400 text-emerald-300" : "border-zinc-700 text-zinc-300"
      } bg-black/30`}
      title={enabled ? "Disable beam" : "Enable beam"}
    >
      Beam: {enabled ? "On" : "Off"}
    </button>
  );
}

