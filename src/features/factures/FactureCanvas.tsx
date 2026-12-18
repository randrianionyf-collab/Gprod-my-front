"use client";

import { useRef } from "react";
import { Stage, Layer, Rect, Text, Line } from "react-konva";
import type Konva from "konva";
import { FactureApi } from "@/interfaces/facture.interface";

interface Props {
  facture: FactureApi;
  onClose: () => void;
}

const WIDTH = 595;
const HEIGHT = 842;
const MARGIN = 40;
const ROW_HEIGHT = 36;
const TABLE_TOP = 250;

function formatAmount(value: number) {
  return `${(value ?? 0).toLocaleString("fr-FR")} Ar`.replace(/[\u202f\u00a0]/g, " ");
}

function formatDate(value: string | null) {
  if (!value) return "-";

  return new Date(value).toLocaleDateString("fr-FR");
}

export default function FactureCanvas({ facture, onClose }: Props) {
  const stageRef = useRef<Konva.Stage>(null);

  const lines = [
    {
      label: `Facture ${facture.numeroFacture}`,
      quantity: 1,
      price: facture.montantTotal,
    },
  ];

  const totalTop = TABLE_TOP + 32 + lines.length * ROW_HEIGHT + 24;

  function handleDownload() {
    const stage = stageRef.current;

    if (!stage) return;

    const uri = stage.toDataURL({ pixelRatio: 2 });
    const link = document.createElement("a");

    link.href = uri;
    link.download = `${facture.numeroFacture}.png`;
    link.click();
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="max-w-full overflow-auto rounded-2xl border border-gray-200">
        <Stage ref={stageRef} width={WIDTH} height={HEIGHT}>
          <Layer listening={false}>
            <Rect x={0} y={0} width={WIDTH} height={HEIGHT} fill="#ffffff" />

            <Rect
              x={MARGIN}
              y={MARGIN}
              width={40}
              height={40}
              cornerRadius={10}
              fill="#d9ef6b"
            />
            <Text
              x={MARGIN}
              y={MARGIN + 9}
              width={40}
              align="center"
              text="G"
              fontSize={22}
              fontStyle="bold"
              fill="#1E1E1E"
            />
            <Text
              x={92}
              y={MARGIN + 10}
              text="GProd"
              fontSize={20}
              fontStyle="bold"
              fill="#1E1E1E"
            />

            <Text
              x={WIDTH - MARGIN - 220}
              y={MARGIN}
              width={220}
              align="right"
              text="FACTURE"
              fontSize={24}
              fontStyle="bold"
              fill="#1E1E1E"
            />
            <Text
              x={WIDTH - MARGIN - 220}
              y={MARGIN + 32}
              width={220}
              align="right"
              text={`N° ${facture.numeroFacture}`}
              fontSize={12}
              fill="#6b7280"
            />

            <Line
              points={[MARGIN, 110, WIDTH - MARGIN, 110]}
              stroke="#e5e7eb"
              strokeWidth={1}
            />

            <Text
              x={MARGIN}
              y={134}
              text="Facturé à"
              fontSize={11}
              fill="#6b7280"
            />
            <Text
              x={MARGIN}
              y={152}
              text={facture.client?.nom ?? "Client inconnu"}
              fontSize={16}
              fontStyle="bold"
              fill="#1E1E1E"
            />

            <Text
              x={WIDTH - MARGIN - 220}
              y={134}
              width={220}
              align="right"
              text="Date"
              fontSize={11}
              fill="#6b7280"
            />
            <Text
              x={WIDTH - MARGIN - 220}
              y={152}
              width={220}
              align="right"
              text={formatDate(facture.dateFacture)}
              fontSize={14}
              fontStyle="bold"
              fill="#1E1E1E"
            />

            <Rect
              x={WIDTH - MARGIN - 100}
              y={182}
              width={100}
              height={24}
              cornerRadius={12}
              fill="#1E1E1E"
            />
            <Text
              x={WIDTH - MARGIN - 100}
              y={188}
              width={100}
              align="center"
              text={facture.statut.replace("_", " ")}
              fontSize={11}
              fill="#ffffff"
            />

            <Rect
              x={MARGIN}
              y={TABLE_TOP}
              width={WIDTH - MARGIN * 2}
              height={32}
              cornerRadius={8}
              fill="#1E1E1E"
            />
            <Text x={MARGIN + 12} y={TABLE_TOP + 10} text="Désignation" fontSize={12} fontStyle="bold" fill="#ffffff" />
            <Text x={280} y={TABLE_TOP + 10} width={50} align="right" text="Qté" fontSize={12} fontStyle="bold" fill="#ffffff" />
            <Text x={345} y={TABLE_TOP + 10} width={90} align="right" text="Prix" fontSize={12} fontStyle="bold" fill="#ffffff" />
            <Text x={445} y={TABLE_TOP + 10} width={98} align="right" text="Total" fontSize={12} fontStyle="bold" fill="#ffffff" />

            {lines.map((line, index) => {
              const y = TABLE_TOP + 32 + index * ROW_HEIGHT;

              return (
                <Text
                  key={index}
                  x={MARGIN + 12}
                  y={y + 12}
                  text={line.label}
                  fontSize={12}
                  fill="#1E1E1E"
                />
              );
            })}

            {lines.map((line, index) => {
              const y = TABLE_TOP + 32 + index * ROW_HEIGHT;

              return (
                <Text key={`q-${index}`} x={280} y={y + 12} width={50} align="right" text={String(line.quantity)} fontSize={12} fill="#1E1E1E" />
              );
            })}

            {lines.map((line, index) => {
              const y = TABLE_TOP + 32 + index * ROW_HEIGHT;

              return (
                <Text key={`p-${index}`} x={345} y={y + 12} width={90} align="right" text={formatAmount(line.price)} fontSize={12} fill="#1E1E1E" />
              );
            })}

            {lines.map((line, index) => {
              const y = TABLE_TOP + 32 + index * ROW_HEIGHT;

              return (
                <Text key={`t-${index}`} x={445} y={y + 12} width={98} align="right" text={formatAmount(line.price * line.quantity)} fontSize={12} fill="#1E1E1E" />
              );
            })}

            {lines.map((_, index) => {
              const y = TABLE_TOP + 32 + (index + 1) * ROW_HEIGHT;

              return (
                <Line
                  key={`l-${index}`}
                  points={[MARGIN, y, WIDTH - MARGIN, y]}
                  stroke="#e5e7eb"
                  strokeWidth={1}
                />
              );
            })}

            <Rect
              x={WIDTH - MARGIN - 230}
              y={totalTop}
              width={230}
              height={44}
              cornerRadius={10}
              fill="#d9ef6b"
            />
            <Text
              x={WIDTH - MARGIN - 216}
              y={totalTop + 15}
              text="Total"
              fontSize={14}
              fontStyle="bold"
              fill="#1E1E1E"
            />
            <Text
              x={WIDTH - MARGIN - 216}
              y={totalTop + 14}
              width={202}
              align="right"
              text={formatAmount(facture.montantTotal)}
              fontSize={16}
              fontStyle="bold"
              fill="#1E1E1E"
            />

            <Text
              x={0}
              y={HEIGHT - 60}
              width={WIDTH}
              align="center"
              text="Merci pour votre confiance."
              fontSize={12}
              fill="#6b7280"
            />
          </Layer>
        </Stage>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleDownload}
          className="bg-[#1E1E1E] text-white font-bold rounded-full px-6 py-3 cursor-pointer"
        >
          Télécharger en PNG
        </button>

        <button
          type="button"
          onClick={onClose}
          className="bg-[#d9ef6b] text-[#1E1E1E] font-bold rounded-full px-6 py-3 cursor-pointer"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}