"use client";

import { useEffect, useRef, useState } from "react";
import {
  Layer,
  Line,
  Rect,
  Stage,
  Text,
  Transformer,
  Group,
  Circle,
  Image
} from "react-konva";
import Konva from "konva";

export default function Facture() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({
    width: 1000,
    height: 500,
  });

  const [selectId, setSelectId] = useState<string | null>(null);

  const shapeRef = useRef<Record<string, any>>({});
  const transformerRef = useRef<any>(null);

  useEffect(() => {
    if (selectId) {
      transformerRef.current?.nodes([shapeRef.current[selectId]]);
      transformerRef.current?.getLayer()?.batchDraw();
    } else {
      transformerRef.current?.nodes([]);
    }
  }, [selectId]);

  const layerRef = useRef<Konva.Layer>(null);
  const circleRef = useRef<Konva.Circle>(null);

  useEffect(() => {
    const animation = new Konva.Animation((frame) => {
      if (!frame || !circleRef.current)
        return;
      circleRef.current.x(
        circleRef.current.x() + frame.timeDiff * 0.8
      );
    }, layerRef.current!);

    animation.start();

    return () => animation.stop();
  }, []);

  const [image, setImage] = useState<HTMLImageElement | null >(null);

  useEffect(() =>{
    const img = new window.Image();
    img.src = "logo.jpg";
    img.onload = () => setImage(img);
  }, []);

  const ventes = [30, 60, 45, 90, 75, 120, 20];
  const points = ventes.flatMap((value, index) => [  
    50 + index * 70,
    200 - value
  ]);

  const ventes1 = [ 
    {jour :"lun", valeur : 30},
    {jour :"mar", valeur : 60},
    {jour :"lun", valeur : 45},
    {jour :"lun", valeur : 90},
    {jour :"lun", valeur : 75},
    {jour :"lun", valeur : 120},
    {jour :"lun", valeur : 20},
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[calc(100vh-64px)] overflow-hidden select-none"
    >
      {size.width > 0 && size.height > 0 && (
        <Stage
          width={size.width}
          height={size.height}
          onMouseDown={(e) => {
            if (
              e.target === e.target.getStage() ||
              e.target.name() === "background"
            ) {
              setSelectId(null);
            }
          }}
          onTouchStart={(e) => {
            if (
              e.target === e.target.getStage() ||
              e.target.name() === "background"
            ) {
              setSelectId(null);
            }
          }}
        >
          <Layer>
            <Rect
              name="background"
              width={size.width}
              height={size.height}
              fill="white"
            />

            <Rect
              ref={(node) => {
                shapeRef.current["rect"] = node;
              }}
              x={20}
              y={20}
              width={50}
              height={50}
              fill="#d9ef6b"
              cornerRadius={10}
              draggable
              onClick={() => setSelectId("rect")}
              onTap={() => setSelectId("rect")}
            />

            {/* Transformer */}
            <Transformer ref={transformerRef} />

            <Group x={50} y={50} scaleX={2} draggable>
              <Rect
                width= {50}
                height= {50}
                fill ="blue"
              />
              <Circle
                radius= {20}
                fill = "orange"
              />
              <Text
                text = "Mon groupe"
                fontSize = {20}
              />
            </Group>
          </Layer>
          <Layer draggable opacity={0.2}>
            <Rect x={50} y={50} width={100} height={80} fill="red" />
            <Circle x={200} y={100} radius={40} fill="blue"/>
          </Layer>

          <Layer visible={true}>
            <Text x={50} y={200} text="Deuxième calque" />
          </Layer>

          <Layer ref={layerRef}>
            <Circle
              ref ={circleRef}
              x={50}
              y={100}
              radius={25}
              fill="blue"
            />
          </Layer>
          {/* 
            <Layer>
              {image && ( 
                // eslint-disable-next-line jsx-a11y/alt-text
                <Image
                  image= {image}
                  x={50}
                  y={50}
                  width={250}
                  height={300}
                  filters = {[Konva.Filters.Grayscale]}
                  cache
                />
              )}
            </Layer>
            */}
          <Layer x = {0} y ={250} draggable={true}>
            <Text
              x = {20}
              y = {20}
              text = "Evolution des ventes"
              fontSize = {18}
              fontStyle="bold"
            />

            <Line 
              points = {points}
              stroke = "#7C3AED"
              strokeWidth = {1}
              tension = {0.3}
            />

            {ventes.map((value, index) =>(
              <Circle
              key={index}
              x = {50 + index * 70}
              y = {200 -value}
              radius = {5}
              fill = "#7C3AED"
              />
            ))}

            {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((value, index) => (
              <Text
                key = {value}
                x = {35 + index * 70}
                y = {215}
                text = {value}
                fontSize={12}
              />
            ))}
          </Layer>
        </Stage>
      )}
    </div>
  );
}
