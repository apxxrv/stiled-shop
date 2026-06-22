import { create } from "zustand";
import { GEN_LOOKS, PRODUCTS, SCAN_CUTOUTS } from "./catalog";
import type {
  CategoryKey,
  FilterCat,
  GenState,
  Product,
  ScanState,
  ScannedItem,
  SheetState,
  TrialTab,
  View,
} from "./types";

interface StoreState {
  view: View;
  count: number;
  filter: FilterCat | null;
  saved: string[];
  modal: Product | null;
  modalOpen: boolean;
  photo: string | null;
  trialTab: TrialTab;
  sheetState: SheetState;
  genState: GenState;
  genDone: boolean;
  genStale: boolean;
  genImg: string | null;
  scanned: Partial<Record<CategoryKey, ScannedItem[]>>;
  scanState: ScanState;
  scanPhoto: string | null;
  myLooks: string[];
  confirm: string | null;

  // actions
  setView: (view: View) => void;
  setFilter: (cat: FilterCat) => void;
  appendFeed: () => void;
  openModal: (p: Product) => void;
  closeModal: () => void;
  removeFromWishlist: (id: string) => void;
  switchTab: (name: TrialTab) => void;
  setPhoto: (dataUrl: string) => void;
  startScan: (dataUrl: string, cat: CategoryKey) => void;
  startGenerate: () => void;
  markGenStale: () => void;
  saveLook: () => void;
  shareLook: () => void;
  setSheetState: (s: SheetState) => void;
}

let scanTimer: ReturnType<typeof setTimeout> | null = null;
let genTimer: ReturnType<typeof setTimeout> | null = null;
let modalTimer: ReturnType<typeof setTimeout> | null = null;
let confirmTimer: ReturnType<typeof setTimeout> | null = null;
let genCount = 0;

function showConfirm(set: (patch: Partial<StoreState>) => void, msg: string) {
  set({ confirm: msg });
  if (confirmTimer) clearTimeout(confirmTimer);
  confirmTimer = setTimeout(() => set({ confirm: null }), 1900);
}

export const useStore = create<StoreState>((set, get) => ({
  view: "home",
  count: 12,
  filter: null,
  saved: ["p01", "p06", "p09", "p13", "p16", "p19", "p23", "p27", "p29"],
  modal: null,
  modalOpen: false,
  photo: null,
  trialTab: "wardrobe",
  sheetState: "peek",
  genState: "idle",
  genDone: false,
  genStale: false,
  genImg: null,
  scanned: {},
  scanState: "idle",
  scanPhoto: null,
  myLooks: [],
  confirm: null,

  setView: (view) => set({ view }),

  setFilter: (cat) => {
    const s = get();
    set({
      view: "home",
      filter: s.view === "home" && s.filter === cat ? null : cat,
      count: 12,
    });
  },

  appendFeed: () => set((s) => ({ count: s.count + 9 })),

  openModal: (p) => {
    if (modalTimer) clearTimeout(modalTimer);
    set({ modal: p, modalOpen: false });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => set({ modalOpen: true }))
    );
  },

  closeModal: () => {
    set({ modalOpen: false });
    modalTimer = setTimeout(() => set({ modal: null }), 520);
  },

  removeFromWishlist: (id) =>
    set((s) => ({ saved: s.saved.filter((x) => x !== id) })),

  switchTab: (name) => {
    if (get().trialTab === name) return;
    set({ trialTab: name });
  },

  setPhoto: (dataUrl) => set({ photo: dataUrl }),

  startScan: (dataUrl, cat) => {
    set({ scanState: "scanning", scanPhoto: dataUrl });
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      const s = get();
      const existing = s.scanned[cat] || [];
      const n = existing.length + 1;
      const id = `scan-${cat}-${n}`;
      const item: ScannedItem = {
        id,
        path: SCAN_CUTOUTS[cat] || SCAN_CUTOUTS.tops,
        color: "",
      };
      set({
        scanned: { ...s.scanned, [cat]: [item, ...existing] },
        scanState: "idle",
        scanPhoto: null,
      });
    }, 2800);
  },

  startGenerate: () => {
    const s = get();
    if (s.genState === "loading") return;
    if (s.genDone && !s.genStale) return; // already current
    set({ genState: "loading" });
    if (genTimer) clearTimeout(genTimer);
    genTimer = setTimeout(() => {
      const img = GEN_LOOKS[genCount % GEN_LOOKS.length];
      genCount += 1;
      set({ genState: "done", genDone: true, genStale: false, genImg: img });
    }, 2700);
  },

  markGenStale: () => {
    const s = get();
    if (s.genDone && !s.genStale) set({ genStale: true });
  },

  saveLook: () => {
    const s = get();
    const img = s.genImg;
    if (!img) return;
    const already = s.myLooks.includes(img);
    set({ myLooks: already ? s.myLooks : [...s.myLooks, img] });
    showConfirm(set, already ? "already in my looks" : "saved to my looks");
  },

  shareLook: () => {
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        navigator
          .share({ title: "My STILED look", text: "Styled in the Trial Room" })
          .catch(() => {});
        showConfirm(set, "sharing…");
        return;
      }
    } catch {
      /* noop */
    }
    showConfirm(set, "link copied");
  },

  setSheetState: (sheetState) => set({ sheetState }),
}));

export { PRODUCTS };
