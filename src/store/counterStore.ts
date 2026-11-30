import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (value: number) => void;
}

// const log =
//   <T>(fn: (set: any) => T, name: string) =>
//   (set: any, get: any) => {
//     console.log(`[${name}] before:`, get());
//     const result = fn(set);
//     console.log(`[${name}] after:`, get());
//     return result;
//   };

export const useCounterStore = create<CounterState>()(
  devtools(
    (set) => ({
      count: 0,
      // increment: () => log((s) => s.set({ count: s.count + 1 }), "increment")(set, get),
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
      setCount: (value) => set({ count: value }),
    }),
    { name: "CounterStore" },
  ),
);
