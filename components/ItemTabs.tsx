'use client';

import { useState } from 'react';

import { ItemCard } from '@/components/ItemCard';
import { accessories, chairs, desks, type Item } from '@/data/products';
import { cn } from '@/lib/cn';
import type { WorkspaceState } from '@/lib/useWorkspace';

type Tab = 'chairs' | 'desks' | 'accessories';

const TABS: { id: Tab; label: string }[] = [
  { id: 'chairs', label: 'Chairs' },
  { id: 'desks', label: 'Desks' },
  { id: 'accessories', label: 'Accessories' },
];

type Props = {
  state: WorkspaceState;
  setDesk: (id: string) => void;
  setChair: (id: string) => void;
  toggleAccessory: (id: string) => void;
};

export function ItemTabs({ state, setDesk, setChair, toggleAccessory }: Props) {
  const [tab, setTab] = useState<Tab>('chairs');

  // Each tab maps to its items, how to tell if one is selected, and what a
  // click does. Desk/chair are single-select, accessories toggle.
  const config: Record<
    Tab,
    {
      items: Item[];
      isSelected: (id: string) => boolean;
      onSelect: (id: string) => void;
    }
  > = {
    chairs: {
      items: chairs,
      isSelected: (id) => state.chairId === id,
      onSelect: setChair,
    },
    desks: {
      items: desks,
      isSelected: (id) => state.deskId === id,
      onSelect: setDesk,
    },
    accessories: {
      items: accessories,
      isSelected: (id) => state.accessoryIds.includes(id),
      onSelect: toggleAccessory,
    },
  };
  const { items, isSelected, onSelect } = config[tab];

  return (
    <div className="rounded-2xl border border-line bg-surface p-3 shadow-sm">
      <div
        role="tablist"
        aria-label="Item categories"
        className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-bg p-1"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="item-panel"
            onClick={() => setTab(t.id)}
            className={cn(
              'rounded-lg px-2 py-1.5 text-sm font-medium text-muted transition',
              'hover:text-ink',
              'focus-visible:outline-2 focus-visible:outline-accent',
              tab === t.id && 'bg-surface text-ink shadow-sm',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="item-panel"
        aria-labelledby={`tab-${tab}`}
        className="grid grid-cols-2 gap-3"
      >
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            selected={isSelected(item.id)}
            onSelect={() => onSelect(item.id)}
          />
        ))}
      </div>
    </div>
  );
}
