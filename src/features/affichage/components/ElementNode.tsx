'use client';

import type Konva from 'konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import { Group, Image as KonvaImage, Rect, Text } from 'react-konva';
import useImage from 'use-image';
import { FONT_FAMILY } from '../constants';
import type { EditorElement, ImageElement, ProductElement, ShapeElement } from '../types';
import { coverCrop, snapDelta } from '../utils/geometry';

interface Props {
  el: EditorElement;
  stageWidth: number;
  stageHeight: number;
  snap: boolean;
  onSelect: () => void;
  onChange: (patch: Partial<EditorElement>) => void;
}

function ShapeBody({ el }: { el: ShapeElement }) {
  const radius = el.shape === 'circle' ? Math.min(el.width, el.height) / 2 : el.radius;
  return (
    <>
      <Rect width={el.width} height={el.height} fill={el.fill} cornerRadius={radius} />
      {el.label && (
        <Text
          width={el.width} height={el.height} text={el.label}
          align="center" verticalAlign="middle"
          fontFamily={FONT_FAMILY} fontStyle="bold"
          fontSize={el.fontSize ?? 20} fill={el.labelColor ?? '#ffffff'}
          listening={false}
        />
      )}
    </>
  );
}

function ImageBody({ el }: { el: ImageElement }) {
  const [img] = useImage(el.src);
  return (
    <>
      <Rect width={el.width} height={el.height} fill="#e4e4e4" cornerRadius={el.cornerRadius} />
      {img && (
        <KonvaImage
          image={img} width={el.width} height={el.height}
          crop={coverCrop(img.width, img.height, el.width, el.height)}
          cornerRadius={el.cornerRadius}
        />
      )}
    </>
  );
}

// Carte produit : photo plein cadre + dégradé sombre + nom et catégorie en blanc.
function ProductBody({ el }: { el: ProductElement }) {
  const [img] = useImage(el.src);
  const band = 80;
  return (
    <>
      <Rect width={el.width} height={el.height} fill="#b9b0f2" cornerRadius={22} />
      {img && (
        <KonvaImage
          image={img} width={el.width} height={el.height}
          crop={coverCrop(img.width, img.height, el.width, el.height)}
          cornerRadius={22}
        />
      )}
      <Rect
        y={el.height - band} width={el.width} height={band}
        cornerRadius={[0, 0, 22, 22]}
        fillLinearGradientStartPoint={{ x: 0, y: 0 }}
        fillLinearGradientEndPoint={{ x: 0, y: band }}
        fillLinearGradientColorStops={[0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,0.72)']}
        listening={false}
      />
      <Text
        x={14} y={el.height - 48} width={el.width - 28} text={el.title}
        fontFamily={FONT_FAMILY} fontStyle="bold" fontSize={17} fill="#ffffff" listening={false}
      />
      <Text
        x={14} y={el.height - 26} width={el.width - 28} text={el.category}
        fontFamily={FONT_FAMILY} fontSize={12} fill="#ffffff" listening={false}
      />
    </>
  );
}

export function ElementNode({ el, stageWidth, stageHeight, snap, onSelect, onChange }: Props) {
  const handleDragMove = (e: KonvaEventObject<DragEvent>) => {
    if (!snap) return;
    const node = e.target;
    const layer = node.getLayer();
    if (!layer) return;
    const rect = node.getClientRect({ relativeTo: layer });
    const { dx, dy } = snapDelta(rect, stageWidth, stageHeight);
    if (dx || dy) node.position({ x: node.x() + dx, y: node.y() + dy });
  };

  const handleDragEnd = (e: KonvaEventObject<DragEvent>) => {
    onChange({ x: Math.round(e.target.x()), y: Math.round(e.target.y()) });
  };

  // Le Transformer change l'échelle du nœud : on la convertit en largeur/hauteur puis on la remet à 1.
  const handleTransformEnd = (e: KonvaEventObject<Event>) => {
    const node = e.target as Konva.Node;
    const sx = node.scaleX();
    const sy = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);
    const pos = { x: Math.round(node.x()), y: Math.round(node.y()), rotation: Math.round(node.rotation()) };
    if (el.kind === 'text') {
      onChange({ ...pos, width: Math.max(20, Math.round(el.width * sx)), fontSize: Math.max(8, Math.round(el.fontSize * sy)) });
    } else {
      onChange({ ...pos, width: Math.max(20, Math.round(el.width * sx)), height: Math.max(20, Math.round(el.height * sy)) });
    }
  };

  const common = {
    id: el.id,
    x: el.x,
    y: el.y,
    rotation: el.rotation,
    opacity: el.opacity,
    visible: el.visible,
    draggable: true,
    onMouseDown: onSelect,
    onTouchStart: onSelect,
    onDragStart: onSelect,
    onDragMove: handleDragMove,
    onDragEnd: handleDragEnd,
    onTransformEnd: handleTransformEnd,
  };

  if (el.kind === 'text') {
    return (
      <Text
        {...common} text={el.text} width={el.width} fontSize={el.fontSize} fill={el.fill}
        fontFamily={FONT_FAMILY} fontStyle="bold" lineHeight={1.02} letterSpacing={-1}
      />
    );
  }

  return (
    <Group {...common}>
      {el.kind === 'shape' && <ShapeBody el={el} />}
      {el.kind === 'image' && <ImageBody el={el} />}
      {el.kind === 'product' && <ProductBody el={el} />}
    </Group>
  );
}
