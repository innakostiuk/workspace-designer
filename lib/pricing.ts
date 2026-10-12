import { accessories, chairs, desks } from '@/data/products';
import type { WorkspaceState } from '@/lib/useWorkspace';

// Created once: building an Intl formatter is relatively expensive.
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
});

/** "$29". All catalogue prices are whole dollars, so no ".00". */
export function formatPrice(amount: number) {
  return usd.format(amount);
}

/**
 * The single source for "what is selected and what does it cost".
 * Used by both the RentBar and the summary dialog.
 */
export function getSetupSummary(state: WorkspaceState) {
  const desk = desks.find((d) => d.id === state.deskId);
  const chair = chairs.find((c) => c.id === state.chairId);
  // Catalogue order, not click order, so the summary always reads the same.
  const extras = accessories.filter((a) => state.accessoryIds.includes(a.id));

  const total =
    (desk?.price ?? 0) +
    (chair?.price ?? 0) +
    extras.reduce((sum, a) => sum + a.price, 0);

  return {
    desk,
    chair,
    accessories: extras,
    total,
    isComplete: Boolean(desk && chair),
  };
}
