import { describe, expect, it } from 'vitest';

import { accessories } from '@/data/products';
import { formatPrice, getSetupSummary } from '@/lib/pricing';
import { initialState } from '@/lib/useWorkspace';

const withAccessories = (accessoryIds: string[]) => ({
  ...initialState,
  accessoryIds,
});

describe('getSetupSummary', () => {
  it('prices the default setup (black desk, black chair, monitor)', () => {
    const summary = getSetupSummary(initialState);

    expect(summary.total).toBe(29 + 15 + 12);
    expect(summary.isComplete).toBe(true);
  });

  it('charges only desk + chair when no accessory is selected', () => {
    const summary = getSetupSummary(withAccessories([]));

    expect(summary.accessories).toEqual([]);
    expect(summary.total).toBe(29 + 15);
  });

  it.each(accessories.map((a) => [a.id, a.price] as const))(
    'adding and removing "%s" changes the total by its price',
    (id, price) => {
      const without = withAccessories([]);
      const withIt = withAccessories([id]);
      const removedAgain = withAccessories(
        withIt.accessoryIds.filter((a) => a !== id),
      );

      const base = getSetupSummary(without).total;
      expect(getSetupSummary(withIt).total - base).toBe(price);
      expect(getSetupSummary(removedAgain).total).toBe(base);
    },
  );

  it('lists accessories in catalogue order, not click order', () => {
    const summary = getSetupSummary(
      withAccessories(['plant', 'monitor', 'lamp']),
    );

    expect(summary.accessories.map((a) => a.id)).toEqual([
      'monitor',
      'lamp',
      'plant',
    ]);
  });

  it('flags the setup as incomplete when the desk is unknown', () => {
    const summary = getSetupSummary({ ...initialState, deskId: 'nope' });

    expect(summary.isComplete).toBe(false);
    expect(summary.total).toBe(15 + 12);
  });
});

describe('formatPrice', () => {
  it('formats whole dollars as USD without cents', () => {
    expect(formatPrice(29)).toBe('$29');
    expect(formatPrice(1234)).toBe('$1,234');
  });
});
