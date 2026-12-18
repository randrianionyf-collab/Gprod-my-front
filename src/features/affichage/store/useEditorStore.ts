import { create } from 'zustand';
import { FORMATS, INITIAL_ELEMENTS, PRODUCT_IMAGE } from '../constants';
import type { AffichageSnapshot, EditorElement, FormatId } from '../types';

interface EditorState {
  format: FormatId;
  width: number;
  height: number;
  background: string;
  snap: boolean;
  grid: boolean;
  elements: EditorElement[]; // du fond vers le dessus
  selectedId: string | null;

  select: (id: string | null) => void;
  addText: () => void;
  addShape: () => void;
  addProduct: () => void;
  addImage: (src: string, name: string) => void;
  updateElement: (id: string, patch: Partial<EditorElement>) => void;
  removeElement: (id: string) => void;
  moveLayer: (id: string, direction: 1 | -1) => void;
  toggleVisible: (id: string) => void;
  setFormat: (id: FormatId) => void;
  setSize: (width: number, height: number) => void;
  setBackground: (color: string) => void;
  toggleSnap: () => void;
  toggleGrid: () => void;
  snapshot: () => AffichageSnapshot;
  load: (s: AffichageSnapshot) => void;
}

const uid = () => `el-${crypto.randomUUID().slice(0, 8)}`;
const base = { rotation: 0, opacity: 1, visible: true };

export const useEditorStore = create<EditorState>((set, get) => {
  const push = (el: EditorElement) => set((s) => ({ elements: [...s.elements, el], selectedId: el.id }));
  const center = (w: number, h: number) => ({
    x: Math.round((get().width - w) / 2),
    y: Math.round((get().height - h) / 2),
  });

  return {
    format: 'poster',
    width: 405,
    height: 540,
    background: '#d9ef6b',
    snap: true,
    grid: true,
    elements: INITIAL_ELEMENTS,
    selectedId: 'el-product',

    select: (id) => set({ selectedId: id }),

    addText: () =>
      push({ ...base, id: uid(), kind: 'text', name: 'Texte', ...center(200, 40),
        text: 'Nouveau texte', fontSize: 28, fill: '#222222', width: 200 }),

    addShape: () =>
      push({ ...base, id: uid(), kind: 'shape', name: 'Forme', ...center(120, 120),
        shape: 'rect', width: 120, height: 120, fill: '#b9b0f2', radius: 16 }),

    addProduct: () =>
      push({ ...base, id: uid(), kind: 'product', name: 'Produit', ...center(190, 240),
        src: PRODUCT_IMAGE, title: 'Nom du produit', category: 'Catégorie', width: 190, height: 240 }),

    addImage: (src, name) =>
      push({ ...base, id: uid(), kind: 'image', name, ...center(200, 200),
        src, width: 200, height: 200, cornerRadius: 14 }),

    updateElement: (id, patch) =>
      set((s) => ({
        elements: s.elements.map((el) => (el.id === id ? ({ ...el, ...patch } as EditorElement) : el)),
      })),

    removeElement: (id) =>
      set((s) => ({
        elements: s.elements.filter((el) => el.id !== id),
        selectedId: s.selectedId === id ? null : s.selectedId,
      })),

    // direction 1 = vers le dessus, -1 = vers le fond
    moveLayer: (id, direction) =>
      set((s) => {
        const i = s.elements.findIndex((el) => el.id === id);
        const j = i + direction;
        if (i < 0 || j < 0 || j >= s.elements.length) return s;
        const next = [...s.elements];
        [next[i], next[j]] = [next[j], next[i]];
        return { elements: next };
      }),

    toggleVisible: (id) =>
      set((s) => ({
        elements: s.elements.map((el) => (el.id === id ? { ...el, visible: !el.visible } : el)),
      })),

    setFormat: (id) => {
      const f = FORMATS.find((x) => x.id === id);
      if (f) set({ format: id, width: f.width, height: f.height });
    },
    setSize: (width, height) => set({ width, height }),
    setBackground: (background) => set({ background }),
    toggleSnap: () => set((s) => ({ snap: !s.snap })),
    toggleGrid: () => set((s) => ({ grid: !s.grid })),

    snapshot: () => {
      const { format, width, height, background, elements } = get();
      return { format, width, height, background, elements };
    },
    load: (s) => set({ ...s, selectedId: null }),
  };
});
