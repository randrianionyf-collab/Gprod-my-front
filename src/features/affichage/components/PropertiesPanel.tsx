'use client';

import type Konva from 'konva';
import type { RefObject } from 'react';
import { BACKGROUNDS, FILLS } from '../constants';
import { useEditorStore } from '../store/useEditorStore';
import { exportImage, exportJson } from '../utils/export';
import { NumberField } from './NumberField';

function Swatches({ colors, value, onPick, label }: { colors: string[]; value?: string; onPick: (c: string) => void; label: string }) {
  return (
    <div className="flex gap-2">
      {colors.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={`${label} ${c}`}
          aria-pressed={value?.toLowerCase() === c}
          onClick={() => onPick(c)}
          className={`h-[30px] w-[30px] rounded-full border-2 border-white ${
            value?.toLowerCase() === c ? 'ring-2 ring-[#222]' : 'ring-1 ring-[#cfcfcf]'
          }`}
          style={{ background: c }}
        />
      ))}
    </div>
  );
}

function Toggle({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onToggle} className="flex w-full items-center justify-between text-[13px] font-medium">
      {label}
      <i className={`relative block h-6 w-10 rounded-xl ${on ? 'bg-[#222]' : 'bg-[#d9d9d9]'}`}>
        <i className={`absolute top-[3px] h-[18px] w-[18px] rounded-full transition-all ${on ? 'left-[19px] bg-[#d9ef6b]' : 'left-[3px] bg-white'}`} />
      </i>
    </button>
  );
}

export function PropertiesPanel({ stageRef }: { stageRef: RefObject<Konva.Stage | null> }) {
  const { width, height, background, snap, grid, elements, selectedId } = useEditorStore();
  const { setSize, setBackground, toggleSnap, toggleGrid, updateElement, snapshot } = useEditorStore();
  const el = elements.find((e) => e.id === selectedId);

  const textValue = el?.kind === 'text' ? el.text : el?.kind === 'shape' ? el.label : el?.kind === 'product' ? el.title : undefined;
  const setText = (v: string) => {
    if (!el) return;
    if (el.kind === 'text') updateElement(el.id, { text: v });
    if (el.kind === 'shape') updateElement(el.id, { label: v });
    if (el.kind === 'product') updateElement(el.id, { title: v, name: v });
  };
  const fill = el?.kind === 'text' || el?.kind === 'shape' ? el.fill : undefined;

  return (
    <aside className="flex min-h-0 flex-col gap-3.5 overflow-y-auto rounded-[26px] bg-white p-[18px]">
      <h2 className="text-[15px] font-semibold">Stage</h2>
      <div className="grid grid-cols-2 gap-2.5">
        <NumberField label="Largeur" value={width} min={100} max={2000} onCommit={(v) => setSize(v, height)} />
        <NumberField label="Hauteur" value={height} min={100} max={2000} onCommit={(v) => setSize(width, v)} />
      </div>
      <div>
        <div className="mb-2 text-[13px] font-semibold">Fond</div>
        <Swatches colors={BACKGROUNDS} value={background} onPick={setBackground} label="Fond" />
      </div>
      <div className="flex flex-col gap-3">
        <Toggle label="Aimanter aux guides" on={snap} onToggle={toggleSnap} />
        <Toggle label="Afficher la grille" on={grid} onToggle={toggleGrid} />
      </div>

      <hr className="border-[#e6e6e6]" />

      <h2 className="text-[15px] font-semibold">Élément sélectionné</h2>
      {el ? (
        <>
          {textValue !== undefined && (
            <div>
              <label htmlFor="el-text" className="mb-1 block text-xs font-semibold">Texte</label>
              <input
                id="el-text"
                value={textValue}
                onChange={(e) => setText(e.target.value)}
                className="h-[42px] w-full rounded-xl bg-[#f3f3f3] px-4 text-sm font-medium"
              />
            </div>
          )}
          {fill && (
            <div>
              <div className="mb-2 text-xs font-semibold">Couleur</div>
              <Swatches colors={FILLS} value={fill} onPick={(c) => updateElement(el.id, { fill: c })} label="Couleur" />
            </div>
          )}
          <NumberField label="Rotation (°)" value={Math.round(el.rotation)} min={-360} max={360} onCommit={(v) => updateElement(el.id, { rotation: v })} />
          <div>
            <label htmlFor="el-opacity" className="mb-1 block text-xs font-semibold">Opacité · {Math.round(el.opacity * 100)} %</label>
            <input
              id="el-opacity" type="range" min={0} max={100}
              value={Math.round(el.opacity * 100)}
              onChange={(e) => updateElement(el.id, { opacity: Number(e.target.value) / 100 })}
              className="w-full accent-[#222]"
            />
          </div>
        </>
      ) : (
        <p className="text-[13px] text-[#5f5f5f]">Cliquez sur un élément de l&apos;affiche pour le modifier.</p>
      )}

      <div className="mt-auto">
        <div className="mb-2 text-[13px] font-semibold">Exporter</div>
        <div className="flex gap-1.5">
          {(['png', 'jpg'] as const).map((t) => (
            <button
              key={t} type="button"
              onClick={() => stageRef.current && exportImage(stageRef.current, width, t)}
              className="flex h-10 flex-1 items-center justify-center rounded-[20px] bg-[#f3f3f3] text-[13px] font-semibold uppercase hover:bg-[#e8e8e8]"
            >
              {t}
            </button>
          ))}
          <button
            type="button" onClick={() => exportJson(snapshot())}
            className="flex h-10 flex-1 items-center justify-center rounded-[20px] bg-[#f3f3f3] text-[13px] font-semibold hover:bg-[#e8e8e8]"
          >
            JSON
          </button>
        </div>
      </div>
    </aside>
  );
}
