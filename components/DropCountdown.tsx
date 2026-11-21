"use client";

import { useEffect, useRef, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export function formatCountdown(ms: number) {
  if (ms <= 0) return "Out now";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const hms = `${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  return d > 0 ? `${d}d ${hms}` : hms;
}

/**
 * Ticks down to a drop's release. Renders a placeholder until mounted so the
 * server and browser clocks can't disagree during hydration. If it reaches
 * zero while someone's watching, the page reloads to reveal the project.
 */
export default function DropCountdown({ releaseAt, className }: { releaseAt: string; className?: string }) {
  const target = Date.parse(releaseAt);
  const [left, setLeft] = useState<number | null>(null);
  const wasCounting = useRef(false);

  useEffect(() => {
    const tick = () => {
      const ms = target - Date.now();
      if (ms > 0) wasCounting.current = true;
      setLeft(ms);
      return ms;
    };
    tick();
    const id = setInterval(() => {
      if (tick() <= 0) {
        clearInterval(id);
        if (wasCounting.current) setTimeout(() => window.location.reload(), 4000);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {left === null ? "--:--:--" : formatCountdown(left)}
    </span>
  );
}
