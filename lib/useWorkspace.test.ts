import { describe, expect, it } from 'vitest';

import { initialState, workspaceReducer } from '@/lib/useWorkspace';

describe('workspaceReducer', () => {
  it('replaces the desk and leaves the rest untouched', () => {
    const next = workspaceReducer(initialState, {
      type: 'setDesk',
      id: 'desk-brown',
    });

    expect(next).toEqual({ ...initialState, deskId: 'desk-brown' });
  });

  it('replaces the chair and leaves the rest untouched', () => {
    const next = workspaceReducer(initialState, {
      type: 'setChair',
      id: 'chair-brown',
    });

    expect(next).toEqual({ ...initialState, chairId: 'chair-brown' });
  });

  it('toggling an accessory on and off returns to the original state', () => {
    const on = workspaceReducer(initialState, {
      type: 'toggleAccessory',
      id: 'lamp',
    });
    const off = workspaceReducer(on, { type: 'toggleAccessory', id: 'lamp' });

    expect(on.accessoryIds).toEqual(['monitor', 'lamp']);
    expect(off).toEqual(initialState);
  });

  it('can toggle off an accessory that is selected by default', () => {
    const next = workspaceReducer(initialState, {
      type: 'toggleAccessory',
      id: 'monitor',
    });

    expect(next.accessoryIds).toEqual([]);
  });

  it('never mutates the state it is given', () => {
    const before = structuredClone(initialState);

    workspaceReducer(initialState, { type: 'toggleAccessory', id: 'plant' });
    workspaceReducer(initialState, { type: 'setDesk', id: 'desk-brown' });

    expect(initialState).toEqual(before);
  });
});
