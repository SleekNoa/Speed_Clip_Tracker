import { create } from "zustand";

const KEY = "moment-ledger-links-v1";

type Override = { occurrenceId: string | null };

function load(): Record<string, Override> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

type State = {
  overrides: Record<string, Override>;
  hydrate: () => void;
  assign: (clipId: string, occurrenceId: string | null) => void;
};

export const useArchive = create<State>((set, get) => ({
  overrides: {},
  hydrate: () => set({ overrides: load() }),
  assign: (clipId, occurrenceId) => {
    const overrides = { ...get().overrides, [clipId]: { occurrenceId } };
    localStorage.setItem(KEY, JSON.stringify(overrides));
    set({ overrides });
  },
}));
