"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBefore } from "@/hooks/useBefore";
import type { NavItem } from "@/types/nav";

interface NavLabelProps {
  item: NavItem;
  /** True when the label sits on a photo/dark surface (the transparent home header). */
  onDark?: boolean;
}

/** A nav item's label — wears the New Year treatment until `item.highlightUntil` passes. */
export function NavLabel({ item, onDark = false }: NavLabelProps) {
  const festive = useBefore(item.highlightUntil);

  if (!festive) return <>{item.label}</>;

  return (
    <span className="inline-flex items-center gap-1.5">
      <Sparkles size={13} aria-hidden className={cn("motion-safe:animate-pulse", onDark ? "text-gold-300" : "text-gold-600")} />
      <span
        className={cn(
          "bg-linear-to-r bg-size-[200%_100%] bg-clip-text pr-0.5 font-bold italic text-transparent motion-safe:animate-shimmer",
          onDark ? "from-gold-300 via-white to-gold-300" : "from-gold-700 via-gold-400 to-gold-700"
        )}
      >
        {item.label}
      </span>
      <span className="bg-gold-500 px-1.5 py-0.5 text-[9px] font-semibold leading-none tracking-[0.12em] text-ink">
        New
      </span>
    </span>
  );
}
