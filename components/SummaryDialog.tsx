'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { WorkspacePreview } from '@/components/WorkspacePreview';
import type { Item } from '@/data/products';
import { cn } from '@/lib/cn';
import { formatPrice, getSetupSummary } from '@/lib/pricing';
import type { WorkspaceState } from '@/lib/useWorkspace';

type Props = {
  state: WorkspaceState;
  onClose: () => void;
};

const buttonBase = `rounded-xl px-5 py-3 font-semibold transition
  focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-accent`;
const primaryButton = `${buttonBase} bg-accent text-accent-ink shadow-sm
  hover:brightness-110 active:brightness-95`;
const secondaryButton = `${buttonBase} border border-line bg-surface
  hover:bg-bg`;

function Row({ label, item }: { label: string; item: Item }) {
  return (
    <li className="flex items-baseline justify-between gap-4 py-2">
      <span>
        <span className="block text-xs text-muted">{label}</span>
        {item.name}
      </span>
      <span className="font-medium whitespace-nowrap">
        {formatPrice(item.price)}/mo
      </span>
    </li>
  );
}

/**
 * Mounted only while open (inside AnimatePresence on the page), so every
 * opening starts fresh on the review step.
 *
 * Native <dialog> + showModal() gives us for free: the rest of the page
 * becomes inert (focus can't leave, screen readers ignore it), the dialog
 * sits in the top layer above the sticky RentBar, and focus moves inside.
 */
export function SummaryDialog({ state, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const confirmedHeadingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<'review' | 'confirmed'>('review');
  const reduceMotion = useReducedMotion();
  const { desk, chair, accessories, total } = getSetupSummary(state);

  // Layout effect: its cleanup runs just before React removes the dialog
  // (after the exit animation). close() then makes the browser return focus
  // to the element that opened it, the Rent button.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Guard: React Strict Mode runs effects twice in development.
    if (!dialog.open) dialog.showModal();

    // <dialog> doesn't lock page scroll by itself.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    return () => {
      root.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  // Move focus to the new heading so screen readers announce the change.
  useEffect(() => {
    if (step === 'confirmed') confirmedHeadingRef.current?.focus();
  }, [step]);

  // Reduced motion: fade only, no scaling.
  const panelHidden = reduceMotion
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.96 };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="summary-title"
      // Escape fires "cancel". Stop the browser closing it instantly and let
      // React unmount it instead, so the exit animation can play.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // Safety net if the browser closes the dialog by itself. The "close"
      // event is async, so it also arrives after Strict Mode's test
      // close() + reopen; skip it when the dialog is open again.
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0
        text-ink backdrop:bg-transparent"
    >
      {/* Our own backdrop: ::backdrop can't be animated with Framer Motion. */}
      <motion.div
        aria-hidden
        className="fixed inset-0 bg-ink/50"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />

      <div
        className="pointer-events-none fixed inset-0 flex items-center
          justify-center md:p-6"
      >
        {/* Mobile: full screen. Desktop: centred panel. */}
        <motion.div
          className="pointer-events-auto flex h-full w-full flex-col bg-surface
            shadow-xl md:h-auto md:max-h-[90dvh] md:max-w-3xl md:rounded-2xl"
          initial={panelHidden}
          animate={{ opacity: 1, scale: 1 }}
          exit={panelHidden}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {step === 'review' ? (
            <>
              {/* Only the middle scrolls, so the buttons stay visible. */}
              <div className="flex-1 overflow-y-auto p-5 md:p-6">
                <h2 id="summary-title" className="text-2xl font-bold">
                  Your setup
                </h2>

                <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-6">
                  <WorkspacePreview state={state} readOnly />

                  <div className="flex flex-col">
                    <ul className="divide-y divide-line">
                      {desk && <Row label="Desk" item={desk} />}
                      {chair && <Row label="Chair" item={chair} />}
                      {accessories.length > 0 ? (
                        accessories.map((a) => (
                          <Row key={a.id} label="Accessory" item={a} />
                        ))
                      ) : (
                        <li className="py-2 text-muted">No accessories</li>
                      )}
                    </ul>

                    <div
                      className="mt-auto flex items-baseline justify-between
                        border-t-2 border-ink pt-3"
                    >
                      <span className="font-medium">Total per month</span>
                      <span className="text-3xl font-bold">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col gap-3 border-t border-line p-4
                  md:flex-row md:items-center md:justify-between md:px-6"
              >
                <p className="text-xs text-muted">
                  Demo only: no order is placed.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className={cn(secondaryButton, 'flex-1 md:flex-none')}
                  >
                    Edit setup
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('confirmed')}
                    className={cn(primaryButton, 'flex-1 md:flex-none')}
                  >
                    Confirm rental
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div
                className="flex flex-1 flex-col items-center justify-center
                  gap-3 overflow-y-auto p-8 text-center md:py-12"
              >
                <span
                  aria-hidden
                  className="grid size-14 place-items-center rounded-full
                    bg-accent text-2xl text-accent-ink"
                >
                  ✓
                </span>
                <h2
                  id="summary-title"
                  ref={confirmedHeadingRef}
                  tabIndex={-1}
                  className="text-2xl font-bold outline-none"
                >
                  Your setup is saved.
                </h2>
                <p className="text-muted">
                  We&apos;ll be in touch about your {formatPrice(total)}/mo
                  rental.
                </p>
                <p className="text-xs text-muted">
                  Demo only: no order is placed.
                </p>
              </div>

              <div className="border-t border-line p-4 md:px-6">
                <button
                  type="button"
                  onClick={onClose}
                  className={cn(primaryButton, 'w-full')}
                >
                  Design another
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </dialog>
  );
}
