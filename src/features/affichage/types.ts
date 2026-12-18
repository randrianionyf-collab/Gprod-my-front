export type FormatId = 'a4' | 'poster' | 'showcase' | 'price' | 'square';

export interface Format {
  id: FormatId;
  label: string;
  width: number;
  height: number;
}

interface BaseElement {
  id: string;
  name: string;
  x: number;
  y: number;
  rotation: number;
  opacity: number; // 0 → 1
  visible: boolean;
}

export interface TextElement extends BaseElement {
  kind: 'text';
  text: string;
  fontSize: number;
  fill: string;
  width: number;
}

export interface ShapeElement extends BaseElement {
  kind: 'shape';
  shape: 'rect' | 'circle';
  width: number;
  height: number;
  fill: string;
  radius: number; // ignoré pour un cercle
  label?: string;
  labelColor?: string;
  fontSize?: number;
}

export interface ImageElement extends BaseElement {
  kind: 'image';
  src: string;
  width: number;
  height: number;
  cornerRadius: number;
}

export interface ProductElement extends BaseElement {
  kind: 'product';
  src: string;
  title: string;
  category: string;
  width: number;
  height: number;
}

export type EditorElement = TextElement | ShapeElement | ImageElement | ProductElement;
export type ElementKind = EditorElement['kind'];

export interface AffichageSnapshot {
  format: FormatId;
  width: number;
  height: number;
  background: string;
  elements: EditorElement[];
}
