'use client';

import { useReducer } from 'react';

import { chairs, desks } from '@/data/products';

export type WorkspaceState = {
  deskId: string;
  chairId: string;
  accessoryIds: string[];
};

type Action =
  | { type: 'setDesk'; id: string }
  | { type: 'setChair'; id: string }
  | { type: 'toggleAccessory'; id: string };

const initialState: WorkspaceState = {
  deskId: desks[0].id,
  chairId: chairs[0].id,
  accessoryIds: ['monitor'],
};

function reducer(state: WorkspaceState, action: Action): WorkspaceState {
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
  const [state, dispatch] = useReducer(reducer, initialState);

  return {
    state,
    setDesk: (id: string) => dispatch({ type: 'setDesk', id }),
    setChair: (id: string) => dispatch({ type: 'setChair', id }),
    toggleAccessory: (id: string) => dispatch({ type: 'toggleAccessory', id }),
  };
}
