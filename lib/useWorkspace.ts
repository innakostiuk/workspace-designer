'use client';

import { useReducer } from 'react';

import { chairs, desks } from '@/data/products';

export type WorkspaceState = {
  deskId: string;
  chairId: string;
  accessoryIds: string[];
};

export type WorkspaceAction =
  | { type: 'setDesk'; id: string }
  | { type: 'setChair'; id: string }
  | { type: 'toggleAccessory'; id: string };

export const initialState: WorkspaceState = {
  deskId: desks[0].id,
  chairId: chairs[0].id,
  accessoryIds: ['monitor'],
};

// Exported so the state logic can be unit-tested as a plain function.
export function workspaceReducer(
  state: WorkspaceState,
  action: WorkspaceAction,
): WorkspaceState {
  switch (action.type) {
    case 'setDesk':
      return { ...state, deskId: action.id };
    case 'setChair':
      return { ...state, chairId: action.id };
    case 'toggleAccessory': {
      const has = state.accessoryIds.includes(action.id);
      return {
        ...state,
        accessoryIds: has
          ? state.accessoryIds.filter((id) => id !== action.id)
          : [...state.accessoryIds, action.id],
      };
    }
  }
}

export function useWorkspace() {
  const [state, dispatch] = useReducer(workspaceReducer, initialState);

  return {
    state,
    setDesk: (id: string) => dispatch({ type: 'setDesk', id }),
    setChair: (id: string) => dispatch({ type: 'setChair', id }),
    toggleAccessory: (id: string) => dispatch({ type: 'toggleAccessory', id }),
  };
}
