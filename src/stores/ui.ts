"use client";

import { create } from "zustand";

export type Notice =
  | { kind: "bag"; productId: string; sizeId: string; quantity: number; id: number }
  | { kind: "message"; title: string; body: string; id: number };

type Panel = "bag" | "search" | "menu" | null;

type UiState = {
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  notice: Notice | null;
  notify: (notice: Omit<Extract<Notice, { kind: "bag" }>, "id"> | Omit<Extract<Notice, { kind: "message" }>, "id">) => void;
  dismissNotice: () => void;
};

let noticeId = 0;

/** Transient interface state. Never persisted. */
export const useUi = create<UiState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  notice: null,
  notify: (notice) => set({ notice: { ...notice, id: ++noticeId } as Notice }),
  dismissNotice: () => set({ notice: null }),
}));
