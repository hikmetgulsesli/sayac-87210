// Counter state types
export interface CounterState {
  value: number;
  history: CounterHistoryEntry[];
  lastUpdated: Date | null;
}

export interface CounterHistoryEntry {
  id: string;
  previousValue: number;
  newValue: number;
  timestamp: Date;
  action: 'increment' | 'decrement' | 'reset';
}

// Counter actions
export type CounterAction =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' };

// Tab navigation
export type TabId = 'counter' | 'history' | 'settings';
