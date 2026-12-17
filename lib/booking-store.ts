import { useSyncExternalStore } from "react";
import { EMPTY, type Booking } from "./lesson";

// Kept outside React so the price table and the form share one draft,
// and in sessionStorage so switching language does not lose it.
const KEY = "lsg-booking";
let state: Booking = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function snapshot() {
  if (!loaded) {
    loaded = true;
    try {
      state = { ...EMPTY, ...JSON.parse(sessionStorage.getItem(KEY) ?? "{}") };
    } catch {
      // Storage can be blocked or corrupt: start from an empty draft.
    }
  }
  return state;
}

export function updateBooking(patch: Partial<Booking>) {
  state = { ...snapshot(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // The draft still lives in memory.
  }
  listeners.forEach((l) => l());
}

export const useBooking = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);
