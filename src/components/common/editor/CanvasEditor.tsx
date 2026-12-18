
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Stage,
  Layer,
  Rect,
  Text,
  Transformer,
} from "react-konva";

export default function CanvasEditor({
  texts,
  setTexts,
  rectangle,
  setRectangle,
  selectedId,
  setSelectedId,
}) {
  const containerRef = useRef(null);
  const transformerRef = useRef(null);
  const nodesRef = useRef({});

  const [size, setSize] = useState({
    width: 800,
    height: 600,
  });

  // Adapter le canvas à son conteneur
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Connecter le Transformer à l'objet sélectionné
  useEffect(() => {
    const transformer = transformerRef.current;
    const node = nodesRef.current[selectedId];

    if (transformer) {
      transformer.nodes(node ? [node] : []);
      transformer.getLayer()?.batchDraw();
    }
  }, [selectedId, texts, rectangle]);

  // Modifier la position d'un texte
  const updateTextPosition = (id, e) => {
    setTexts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              x: e.target.x(),
              y: e.target.y(),
            }
          : item
      )
    );
  };

  // Modifier la position d'un rectangle
  const updateRectanglePosition = (id, e) => {
    setRectangle((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              x: e.target.x(),
              y: e.target.y(),
            }
          : item
      )
    );
  };

  // Enregistrer les transformations
  const handleTransformEnd = (id, type, e) => {
    const node = e.target;

    if (type === "text") {
      const fontSize = Math.max(
        8,
        node.fontSize() * node.scaleY()
      );

      setTexts((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                x: node.x(),
                y: node.y(),
                fontSize,
              }
            : item
        )
      );

    } else {
      setRectangle((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                x: node.x(),
                y: node.y(),
                width: Math.max(10, node.width() * node.scaleX()),
                height: Math.max(10, node.height() * node.scaleY()),
              }
            : item
        )
      );
    }

    node.scaleX(1);
    node.scaleY(1);
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-slate-200 flex items-center justify-center overflow-hidden"
    >
      <Stage
        width={Math.max(1, size.width)}
        height={Math.max(1, size.height)}
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) {
            setSelectedId(null);
          }
        }}
      >
        <Layer>

          {/* Textes */}
          {texts.map((item) => (
            <Text
              key={item.id}
              ref={(node) => {
                if (node) nodesRef.current[item.id] = node;
                else delete nodesRef.current[item.id];
              }}
              {...item}
              draggable
              onClick={() => setSelectedId(item.id)}
              onTap={() => setSelectedId(item.id)}
              onDragEnd={(e) =>
                updateTextPosition(item.id, e)
              }
              onTransformEnd={(e) =>
                handleTransformEnd(item.id, "text", e)
              }
            />
          ))}

          {/* Rectangles */}
          {rectangle.map((item) => (
            <Rect
              key={item.id}
              ref={(node) => {
                if (node) nodesRef.current[item.id] = node;
                else delete nodesRef.current[item.id];
              }}
              {...item}
              draggable
              onClick={() => setSelectedId(item.id)}
              onTap={() => setSelectedId(item.id)}
              onDragEnd={(e) =>
                updateRectanglePosition(item.id, e)
              }
              onTransformEnd={(e) =>
                handleTransformEnd(item.id, "rectangle", e)
              }
            />
          ))}

          {/* Outil de transformation */}
          <Transformer
            ref={transformerRef}
            rotateEnabled={false}
            keepRatio={false}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 10 || newBox.height < 10) {
                return oldBox;
              }

              return newBox;
            }}
          />

        </Layer>
      </Stage>
    </div>
  );
}
