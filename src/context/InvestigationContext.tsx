// Global state for the Interactive Investigation system
// Tracks which clues have been found across all location scenes.

import React, { createContext, useContext, useReducer, useCallback } from 'react';

// ────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────
interface InvestigationState {
  /** Map of locationId → Set of found clueIds */
  foundClues: Record<string, Set<string>>;
}

type InvestigationAction =
  | { type: 'COLLECT_CLUE'; locationId: string; clueId: string }
  | { type: 'RESET' };

interface InvestigationContextType {
  state: InvestigationState;
  collectClue: (locationId: string, clueId: string) => void;
  isClueFound: (locationId: string, clueId: string) => boolean;
  locationCluesFound: (locationId: string) => number;
  totalCluesFound: number;
  isLocationComplete: (locationId: string, totalClues: number) => boolean;
  allComplete: boolean;
}

// ────────────────────────────────────────────────────────────
// Reducer
// ────────────────────────────────────────────────────────────
const TOTAL_CLUES_PER_LOCATION = 3;
const TOTAL_LOCATIONS = 4;
const GRAND_TOTAL = TOTAL_CLUES_PER_LOCATION * TOTAL_LOCATIONS; // 12

function investigationReducer(
  state: InvestigationState,
  action: InvestigationAction
): InvestigationState {
  switch (action.type) {
    case 'COLLECT_CLUE': {
      const { locationId, clueId } = action;
      const existing = state.foundClues[locationId] ?? new Set<string>();
      if (existing.has(clueId)) return state; // already found
      const updated = new Set(existing);
      updated.add(clueId);
      return {
        ...state,
        foundClues: { ...state.foundClues, [locationId]: updated },
      };
    }
    case 'RESET':
      return { foundClues: {} };
    default:
      return state;
  }
}

// ────────────────────────────────────────────────────────────
// Context
// ────────────────────────────────────────────────────────────
const InvestigationContext = createContext<InvestigationContextType | undefined>(undefined);

export const InvestigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(investigationReducer, { foundClues: {} });

  const collectClue = useCallback((locationId: string, clueId: string) => {
    dispatch({ type: 'COLLECT_CLUE', locationId, clueId });
  }, []);

  const isClueFound = useCallback(
    (locationId: string, clueId: string) =>
      state.foundClues[locationId]?.has(clueId) ?? false,
    [state.foundClues]
  );

  const locationCluesFound = useCallback(
    (locationId: string) => state.foundClues[locationId]?.size ?? 0,
    [state.foundClues]
  );

  const totalCluesFound = Object.values(state.foundClues).reduce(
    (sum, set) => sum + set.size,
    0
  );

  const isLocationComplete = useCallback(
    (locationId: string, totalClues: number) =>
      (state.foundClues[locationId]?.size ?? 0) >= totalClues,
    [state.foundClues]
  );

  const allComplete = totalCluesFound >= GRAND_TOTAL;

  return (
    <InvestigationContext.Provider
      value={{
        state,
        collectClue,
        isClueFound,
        locationCluesFound,
        totalCluesFound,
        isLocationComplete,
        allComplete,
      }}
    >
      {children}
    </InvestigationContext.Provider>
  );
};

export const useInvestigation = (): InvestigationContextType => {
  const ctx = useContext(InvestigationContext);
  if (!ctx) throw new Error('useInvestigation must be used within InvestigationProvider');
  return ctx;
};

export { GRAND_TOTAL, TOTAL_CLUES_PER_LOCATION };
