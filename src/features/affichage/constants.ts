import type { EditorElement, Format } from './types';

export const FORMATS: Format[] = [
  { id: 'a4', label: 'Affiche A4', width: 420, height: 594 },
  { id: 'poster', label: 'Affiche 3:4', width: 405, height: 540 },
  { id: 'showcase', label: 'Vitrine 16:9', width: 640, height: 360 },
  { id: 'price', label: 'Étiquette de prix', width: 300, height: 150 },
  { id: 'square', label: 'Carré 1:1', width: 450, height: 450 },
];

export const BACKGROUNDS = ['#d9ef6b', '#b9b0f2', '#ffffff', '#222222'];
export const FILLS = ['#222222', '#d9ef6b', '#b9b0f2', '#ffffff'];
export const FONT_FAMILY = "'Plus Jakarta Sans', system-ui, sans-serif";
export const PRODUCT_IMAGE = '/images/produit-huile.jpg';

// Ordre du tableau = ordre d'empilement (le premier est tout au fond).
export const INITIAL_ELEMENTS: EditorElement[] = [
  {
    id: 'el-title', kind: 'text', name: 'Promo de décembre', x: 28, y: 28,
    rotation: 0, opacity: 1, visible: true,
    text: 'PROMO DE DÉCEMBRE', fontSize: 42, fill: '#222222', width: 340,
  },
  {
    id: 'el-badge', kind: 'shape', name: 'Pastille −20 %', x: 268, y: 150,
    rotation: 0, opacity: 1, visible: true,
    shape: 'circle', width: 104, height: 104, fill: '#222222', radius: 0,
    label: '−20 %', labelColor: '#d9ef6b', fontSize: 26,
  },
  {
    id: 'el-product', kind: 'product', name: 'Huile de table 1 L', x: 105, y: 200,
    rotation: -4, opacity: 1, visible: true,
    src: PRODUCT_IMAGE, title: 'Huile de table 1 L', category: 'Épicerie',
    width: 190, height: 240,
  },
  {
    id: 'el-price', kind: 'shape', name: '9 800 Ar', x: 216, y: 430,
    rotation: 0, opacity: 1, visible: true,
    shape: 'rect', width: 150, height: 52, fill: '#222222', radius: 16,
    label: '9 800 Ar', labelColor: '#d9ef6b', fontSize: 24,
  },
];
