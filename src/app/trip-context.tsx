
'use client';

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from 'react';
import type { Package, Flight, Hotel } from '@/types';

type TripItem = (Package | Flight | Hotel) & { type: string };

interface TripContextType {
  tripItems: TripItem[];
  addTripItem: (item: TripItem) => void;
  removeTripItem: (itemId: string) => void;
  clearTrip: () => void;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export function TripProvider({ children }: { children: ReactNode }) {
  const [tripItems, setTripItems] = useState<TripItem[]>([]);

  const addTripItem = useCallback((item: TripItem) => {
    setTripItems((prevItems) => [...prevItems, item]);
  }, []);

  const removeTripItem = useCallback((itemId: string) => {
    setTripItems((prevItems) =>
      prevItems.filter((item) => {
        if ('id' in item) {
          return item.id !== itemId;
        }
        return false;
      })
    );
  }, []);

  const clearTrip = useCallback(() => {
    setTripItems([]);
  }, []);

  return (
    <TripContext.Provider
      value={{ tripItems, addTripItem, removeTripItem, clearTrip }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);
  if (context === undefined) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
}
