"use client";

import { NEW_YEAR_THEME_UNTIL } from "@/constants/site";
import { useBefore } from "@/hooks/useBefore";

// A fixed spread rather than Math.random(), so render stays pure.
const FLAKES = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  size: 3 + (i % 4) * 2,
  opacity: 0.55 + (i % 4) * 0.12,
  fall: 10 + (i % 6) * 2.5,
  sway: 3 + (i % 5),
  delay: -((i * 7) % 23),
}));

/** Site-wide New Year dressing: soft snow drifting down over every page, below the header. */
export function NewYearTheme() {
  const festive = useBefore(NEW_YEAR_THEME_UNTIL);
  if (!festive) return null;

  return (
    // Hidden outright under reduced motion — still snow would just be dots on the page.
    <div aria-hidden className="pointer-events-none fixed inset-0 z-70 hidden overflow-hidden motion-safe:block">
      {FLAKES.map((flake, i) => (
        // Two layers so the fall stays linear while the sideways drift eases back and forth.
        <span
          key={i}
          className="absolute -top-4 animate-snow-fall"
          style={{ left: `${flake.left}%`, animationDuration: `${flake.fall}s`, animationDelay: `${flake.delay}s` }}
        >
          <span
            // White with a faint navy halo: reads as white on dark sections, soft grey on white ones.
            className="block animate-snow-sway rounded-full bg-white shadow-[0_0_3px_1px_rgb(7_36_61/0.28)]"
            style={{
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.sway}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
