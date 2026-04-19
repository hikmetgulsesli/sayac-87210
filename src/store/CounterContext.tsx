import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { CounterState, CounterAction, CounterHistoryEntry } from '../types/counter';

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

const initialState: CounterState = {
  value: 0,
  history: [],
  lastUpdated: null,
};

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'INCREMENT': {
      const entry: CounterHistoryEntry = {
        id: generateId(),
        previousValue: state.value,
        newValue: state.value + 1,
        timestamp: new Date(),
        action: 'increment',
      };
      return {
        ...state,
        value: state.value + 1,
        history: [entry, ...state.history],
        lastUpdated: new Date(),
      };
    }
    case 'DECREMENT': {
      const entry: CounterHistoryEntry = {
        id: generateId(),
        previousValue: state.value,
        newValue: state.value - 1,
        timestamp: new Date(),
        action: 'decrement',
      };
      return {
        ...state,
        value: state.value - 1,
        history: [entry, ...state.history],
        lastUpdated: new Date(),
      };
    }
    case 'RESET': {
      if (state.value === 0) return state;
      const entry: CounterHistoryEntry = {
        id: generateId(),
        previousValue: state.value,
        newValue: 0,
        timestamp: new Date(),
        action: 'reset',
      };
      return {
        ...state,
        value: 0,
        history: [entry, ...state.history],
        lastUpdated: new Date(),
      };
    }
    default:
      return state;
  }
}

interface CounterContextValue {
  state: CounterState;
  dispatch: React.Dispatch<CounterAction>;
}

const CounterContext = createContext<CounterContextValue | null>(null);

/* eslint-disable react-refresh/only-export-components */
export function CounterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounter(): CounterContextValue {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error('useCounter must be used within a CounterProvider');
  }
  return context;
}
