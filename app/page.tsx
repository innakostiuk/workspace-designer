'use client';

import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';

import { ItemTabs } from '@/components/ItemTabs';
import { RentBar } from '@/components/RentBar';
import { SummaryDialog } from '@/components/SummaryDialog';
import { WorkspacePreview } from '@/components/WorkspacePreview';
import { getSetupSummary } from '@/lib/pricing';
import { useWorkspace } from '@/lib/useWorkspace';

export default function Home() {
  const { state, setDesk, setChair, toggleAccessory } = useWorkspace();
  const { total, isComplete } = getSetupSummary(state);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <main
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8
          md:gap-8"
      >
        <header className="text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Design Your Workspace!
          </h1>
          <p className="mt-2 text-muted">Create Your Perfect Setup!</p>
        </header>

        {/* Mobile: preview first, then the picker. Desktop: picker left. */}
        <div
          className="grid gap-6 md:grid-cols-[320px_1fr] md:items-start
            md:gap-8"
        >
          <div className="md:order-2">
            <WorkspacePreview state={state} />
          </div>
          <div className="md:order-1">
            <ItemTabs
              state={state}
              setDesk={setDesk}
              setChair={setChair}
              toggleAccessory={toggleAccessory}
            />
          </div>
        </div>
      </main>

      {/* Full-width bar: sticky on mobile, in normal flow on desktop. */}
      <div className="sticky bottom-0 z-10 md:static">
        <RentBar
          total={total}
          disabled={!isComplete}
          onRent={() => setIsSummaryOpen(true)}
        />
      </div>

      <AnimatePresence>
        {isSummaryOpen && (
          <SummaryDialog
            state={state}
            onClose={() => setIsSummaryOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
