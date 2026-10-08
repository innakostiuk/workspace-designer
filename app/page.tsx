'use client';

// TEMPORARY: debug page to verify the preview and state. Replaced by the
// real configurator UI in a later task.

import { WorkspacePreview } from '@/components/WorkspacePreview';
import { accessories, chairs, desks } from '@/data/products';
import { cn } from '@/lib/cn';
import { useWorkspace } from '@/lib/useWorkspace';

function OptionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-md border border-zinc-300 px-3 py-1.5 text-sm',
        active && 'border-zinc-900 bg-zinc-900 text-white',
      )}
    >
      {children}
    </button>
  );
}

export default function Home() {
  const { state, setDesk, setChair, toggleAccessory } = useWorkspace();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <WorkspacePreview state={state} />

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">Desk</h2>
        <div className="flex flex-wrap gap-2">
          {desks.map((d) => (
            <OptionButton
              key={d.id}
              active={state.deskId === d.id}
              onClick={() => setDesk(d.id)}
            >
              {d.name} · ${d.price}/mo
            </OptionButton>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">Chair</h2>
        <div className="flex flex-wrap gap-2">
          {chairs.map((c) => (
            <OptionButton
              key={c.id}
              active={state.chairId === c.id}
              onClick={() => setChair(c.id)}
            >
              {c.name} · ${c.price}/mo
            </OptionButton>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">Accessories</h2>
        <div className="flex flex-wrap gap-2">
          {accessories.map((a) => (
            <OptionButton
              key={a.id}
              active={state.accessoryIds.includes(a.id)}
              onClick={() => toggleAccessory(a.id)}
            >
              {a.name} · ${a.price}/mo
            </OptionButton>
          ))}
        </div>
      </section>

      <pre className="rounded-md bg-zinc-100 p-3 text-xs">
        {JSON.stringify(state, null, 2)}
      </pre>
    </main>
  );
}
