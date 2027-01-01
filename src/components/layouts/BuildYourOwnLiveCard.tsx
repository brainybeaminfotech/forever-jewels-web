"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import { X } from "lucide-react";
import { BUILDERS } from "@/data/build-your-own";
import { Button } from "@/components/ui";

const STORAGE_KEY = "fj_build_live_bar_dismissed";
const EASE = [0.22, 1, 0.36, 1] as const;
const subscribe = () => () => {};

function wasDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false; // storage blocked: show the card, closing still works for this page view
  }
}

const card: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.92 },
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE, delay: 1, delayChildren: 1.3, staggerChildren: 0.12 },
  },
  gone: { opacity: 0, y: 32, scale: 0.95, transition: { duration: 0.3, ease: EASE } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** "Now Live" launch card for the 3D builders, pinned to the bottom-left corner until closed. */
export function BuildYourOwnLiveCard() {
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);
  // Server snapshot is "dismissed", so the card is never in cached HTML and animates in after hydration.
  const dismissed = useSyncExternalStore(subscribe, wasDismissed, () => true);
  // Pointless on the builders themselves, where it would also cover the embedded app.
  const visible = !closed && !dismissed && !pathname.startsWith("/build-your-own");

  function dismiss() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // storage blocked — the state below still hides it
    }
    setClosed(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.aside
            aria-label="Build Your Own is now live"
            variants={card}
            initial="hidden"
            animate="shown"
            exit="gone"
            // Width stops short of the floating action button in the opposite corner on phones.
            className="fixed bottom-4 left-4 z-60 w-[calc(100vw-6.5rem)] max-w-80 origin-bottom-left border border-gold-300 bg-gold-50 shadow-luxury-lg sm:bottom-6 sm:left-6"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close announcement"
              className="absolute right-1 top-1 z-10 flex h-8 w-8 items-center justify-center text-navy transition-colors hover:text-gold-600"
            >
              <X size={16} />
            </button>

            <div className="px-5 pt-6 text-center">
              <motion.p
                variants={item}
                className="flex items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.35em] text-navy"
              >
                <span aria-hidden className="relative flex h-1.5 w-1.5 rotate-45">
                  <span className="absolute inset-0 bg-gold-500 motion-safe:animate-ping" />
                  <span className="relative h-1.5 w-1.5 bg-gold-500" />
                </span>
                Now Live
              </motion.p>
              <motion.p variants={item} className="mt-1.5 font-display text-2xl italic leading-tight sm:text-3xl">
                {/* Navy text with a gold glint sweeping across it. */}
                <span className="inline-block bg-[linear-gradient(110deg,var(--color-navy)_38%,var(--color-gold-500)_50%,var(--color-navy)_62%)] bg-size-[200%_100%] bg-clip-text px-1 text-transparent motion-safe:animate-shimmer">
                  Build Your Own
                </span>
              </motion.p>
              <motion.p variants={item} className="mt-1 font-serif text-base text-navy">
                Engagement Rings &amp; Diamond Studs
              </motion.p>
            </div>

            <motion.div variants={item} className="relative mt-4 hidden aspect-[16/7] overflow-hidden sm:block">
              {/* Slow push-in on the photo. */}
              <motion.div
                className="absolute inset-0"
                animate={{ scale: [1, 1.1] }}
                transition={{ duration: 9, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
              >
                <Image
                  src="/images/build-your-own-live.webp"
                  alt="A diamond engagement ring and a pair of diamond studs in yellow gold, resting on navy velvet"
                  fill
                  sizes="20rem"
                  unoptimized
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div variants={item} className="flex flex-col gap-2 p-4 sm:flex-row">
              {BUILDERS.map((builder, index) => (
                <Button
                  key={builder.slug}
                  href={`/build-your-own/${builder.slug}`}
                  size="sm"
                  variant={index === 0 ? "primary" : "outline"}
                  className="flex-1 whitespace-nowrap px-3"
                >
                  {builder.label}
                </Button>
              ))}
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
