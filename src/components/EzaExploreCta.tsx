'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface EzaExploreCtaProps {
  url?: string;
}

export default function EzaExploreCta({ url = '' }: EzaExploreCtaProps) {
  const platformUrl = url.trim();
  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (platformUrl) {
    return (
      <a
        href={platformUrl}
        {...(platformUrl.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        className="inline-flex min-w-[190px] items-center justify-center rounded-lg bg-green-600 px-8 py-2.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-green-700 hover:shadow-lg"
      >
        Explore Platform
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-w-[190px] items-center justify-center rounded-lg bg-green-600 px-8 py-2.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-green-700 hover:shadow-lg"
      >
        Explore Platform
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label="Close coming soon dialog"
              className="absolute inset-0 bg-emerald-950/55 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl shadow-emerald-950/20"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-green-700 to-teal-800 px-6 pb-10 pt-6 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 left-8 h-36 w-36 rounded-full bg-teal-300/20 blur-2xl" />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-50">
                    Coming Soon
                  </span>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
                    </svg>
                  </button>
                </div>

                <div className="relative mt-8 flex justify-center">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 shadow-lg backdrop-blur-sm">
                    <svg className="h-10 w-10 text-emerald-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M8.757 15.243l-2.121 2.121m12.728 0l-2.121-2.121M8.757 8.757L6.636 6.636" />
                      <circle cx="12" cy="12" r="3.25" />
                    </svg>
                    <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,0.9)]" />
                  </div>
                </div>
              </div>

              <div className="relative -mt-5 rounded-t-3xl bg-white px-6 pb-6 pt-7 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-green-700">
                  Eza Climavise
                </p>
                <h3 id={titleId} className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900">
                  Platform launching soon
                </h3>
                <p id={descriptionId} className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  Our environmental intelligence platform is nearly ready. Satellite radar, sensor
                  networks, and verified alerts are being prepared for early access.
                </p>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-800"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
