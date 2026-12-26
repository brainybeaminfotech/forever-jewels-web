import Image from "next/image";
import Link from "next/link";
import { BUILD_STEPS } from "@/data/build-your-own";
import type { NavChild } from "@/types";

interface BuildYourOwnPanelProps {
  items: NavChild[];
  onNavigate: () => void;
}

/** Photo-card dropdown for nav items with `children` ("Build Your Own"). */
export function BuildYourOwnPanel({ items, onNavigate }: BuildYourOwnPanelProps) {
  return (
    // Capped to the space under the fixed header so short laptop screens can still reach the steps.
    <div className="max-h-[calc(100vh-10rem)] w-4xl max-w-full overflow-y-auto px-8 py-7">
      <div className="flex items-baseline justify-between text-ink">
        <p className="text-sm font-medium uppercase tracking-[0.15em]">Design Your Own</p>
        <p className="text-xs font-medium uppercase tracking-[0.15em]">By You. For You.</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-5">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className="group border border-warm-200 bg-warm-50 transition-colors hover:border-gold-400"
          >
            {item.image && (
              <div className="relative aspect-2/1 overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <div className="px-6 py-4">
              <p className="text-sm font-medium uppercase tracking-[0.15em] text-ink underline-offset-4 group-hover:underline">
                {item.label}
              </p>
              {item.description && <p className="mt-1.5 text-sm text-warm-600">{item.description}</p>}
            </div>
          </Link>
        ))}
      </div>

      <ol className="mt-6 grid grid-cols-3 gap-6 border-t border-warm-200 pt-5">
        {BUILD_STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="font-display text-2xl leading-none text-gold-600" aria-hidden="true">
              0{index + 1}
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">{step.title}</p>
              <p className="mt-1.5 text-sm text-warm-600">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
