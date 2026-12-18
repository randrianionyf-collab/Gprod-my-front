'use client';

import type Konva from 'konva';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Layer, Rect, Stage, Transformer } from 'react-konva';
import { useEditorStore } from '../store/useEditorStore';
import { ElementNode } from './ElementNode';

const PADDING = 48;

export function EditorStage({ stageRef }: { stageRef: RefObject<Konva.Stage | null> }) {
  const { width, height, background, elements, selectedId, snap, grid } = useEditorStore();
  const select = useEditorStore((s) => s.select);
  const updateElement = useEditorStore((s) => s.updateElement);

  const boxRef = useRef<HTMLDivElement>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const [box, setBox] = useState({ w: 800, h: 600 });

  // La scène est réduite pour tenir dans la zone ; l'export, lui, garde la taille réelle.
  useEffect(() => {
    const node = boxRef.current;
    if (!node) return;
    const ro = new ResizeObserver(([entry]) =>
      setBox({ w: entry.contentRect.width, h: entry.contentRect.height }),
    );
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const scale = Math.max(0.1, Math.min(1, (box.w - PADDING) / width, (box.h - PADDING) / height));

  // Attache le Transformer au nœud sélectionné.
  useEffect(() => {
    const tr = trRef.current;
    const stage = stageRef.current;
    if (!tr || !stage) return;
    const node = selectedId ? stage.findOne(`#${selectedId}`) : null;
    tr.nodes(node && node.visible() ? [node] : []);
    tr.getLayer()?.batchDraw();
  }, [selectedId, elements, scale, stageRef]);

  return (
    <div
      ref={boxRef}
      className="relative flex min-h-0 items-center justify-center overflow-hidden rounded-[26px] bg-[#f1f1f1]"
      style={
        grid
          ? { backgroundImage: 'radial-gradient(circle,#c9c9c9 1.2px,transparent 1.5px)', backgroundSize: '24px 24px' }
          : undefined
      }
    >
      <div className="shadow-[0_12px_32px_rgba(0,0,0,.18)]">
        <Stage
          ref={stageRef}
          width={width * scale}
          height={height * scale}
          scaleX={scale}
          scaleY={scale}
          onMouseDown={(e) => {
            if (e.target === e.target.getStage() || e.target.name() === 'paper') select(null);
          }}
          onTouchStart={(e) => {
            if (e.target === e.target.getStage() || e.target.name() === 'paper') select(null);
          }}
        >
          <Layer>
            <Rect name="paper" width={width} height={height} fill={background} />
            {elements.map((el) => (
              <ElementNode
                key={el.id}
                el={el}
                stageWidth={width}
                stageHeight={height}
                snap={snap}
                onSelect={() => select(el.id)}
                onChange={(patch) => updateElement(el.id, patch)}
              />
            ))}
          </Layer>
          <Layer name="ui">
            <Transformer
              ref={trRef}
              rotateEnabled
              keepRatio={false}
              rotationSnaps={[0, 90, 180, 270]}
              anchorSize={9}
              anchorCornerRadius={3}
              borderStroke="#222222"
              anchorStroke="#222222"
              boundBoxFunc={(oldBox, newBox) => (newBox.width < 20 || newBox.height < 20 ? oldBox : newBox)}
            />
          </Layer>
        </Stage>
      </div>
      <div className="absolute bottom-4 left-4 rounded-[18px] bg-white px-3.5 py-2 text-xs font-semibold">
        Stage {width} × {height} px · {Math.round(scale * 100)} %
      </div>
    </div>
  );
}
