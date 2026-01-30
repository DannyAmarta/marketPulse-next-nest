"use client";

import { useEffect, useState } from "react";
import CanvasBeam from "./CanvasBeam";

export default function CanvasBeamMount() {
  if (typeof window === "undefined") return null;

  // respect user prefs
  try {
    const save = (navigator as any).connection?.saveData;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (save || reduced) return null;
  } catch { }

  // simple device heuristics
  const isDesktop = window.innerWidth >= 900;
  if (!isDesktop) return null;

  // check user toggle
  try {
    const raw = localStorage.getItem("mp:beam_enabled");
    if (raw === "0") return null;
  } catch { }

  // listen for toggle events to unmount if turned off
  const [, setTick] = useState(0);

  useEffect(() => {
    const onToggle = () => setTick(Math.random());
    window.addEventListener("mp:beam:toggle", onToggle as EventListener);
    return () => window.removeEventListener("mp:beam:toggle", onToggle as EventListener);
  }, []);

  return <CanvasBeam />;
}

