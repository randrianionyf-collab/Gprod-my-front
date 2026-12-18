'use client';

import type Konva from 'konva';
import { useEffect, useRef, useState } from 'react';
import { FORMATS } from '../constants';
import { saveAffichage } from '../services/affichage.service';
import { useEditorStore } from '../store/useEditorStore';
import { exportImage } from '../utils/export';
import { EditorStage } from './EditorStage';
import { LayersPanel } from './LayersPanel';
import { PropertiesPanel } from './PropertiesPanel';

export function AffichageEditor() {
  const stageRef = useRef<Konva.Stage>(null);
  const { format, width, selectedId } = useEditorStore();
  const { setFormat, removeElement, snapshot } = useEditorStore();
  const [saved, setSaved] = useState(false);

  // Suppr / Retour arrière supprime l'élément sélectionné (sauf pendant la saisie dans un champ).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) removeElement(selectedId);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId, removeElement]);

  const save = async () => {
    await saveAffichage(snapshot());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="flex h-screen flex-col gap-3.5 bg-[#e0e0e0] px-6 py-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="mb-0.5 text-[13px] text-[#5f5f5f]">Affichages / Nouvel affichage</p>
          <h1 className="text-[34px] font-semibold tracking-tight">Créer un affichage</h1>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => stageRef.current && exportImage(stageRef.current, width, 'png')}
            className="h-11 rounded-full bg-white px-[26px] text-sm font-bold"
          >
            Exporter en PNG
          </button>
          <button type="button" onClick={save} className="h-11 rounded-full bg-[#d9ef6b] px-[26px] text-sm font-bold">
            {saved ? 'Enregistré ✓' : 'Enregistrer'}
          </button>
        </div>
      </header>

      <div className="flex gap-2.5" role="tablist" aria-label="Format">
        {FORMATS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={f.id === format}
            onClick={() => setFormat(f.id)}
            className={`h-11 rounded-full px-5 text-sm font-medium ${f.id === format ? 'bg-[#222] text-white' : 'bg-white'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[240px_1fr_270px] gap-4">
        <LayersPanel />
        <EditorStage stageRef={stageRef} />
        <PropertiesPanel stageRef={stageRef} />
      </div>
    </main>
  );
}
