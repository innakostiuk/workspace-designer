'use client';

import { ItemTabs } from '@/components/ItemTabs';
import { RentBar } from '@/components/RentBar';
import { WorkspacePreview } from '@/components/WorkspacePreview';
import { getMonthlyTotal } from '@/data/products';
import { useWorkspace } from '@/lib/useWorkspace';

export default function Home() {
  const { state, setDesk, setChair, toggleAccessory } = useWorkspace();

  // Placeholder: Task 3 opens the summary view here.
  const onRent = () => {
    console.log('Rent setup', state);
  };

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
        <RentBar total={getMonthlyTotal(state)} onRent={onRent} />
      </div>
    </div>
  );
}
