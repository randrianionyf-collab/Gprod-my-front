'use client';

import { ChevronDown, ChevronUp, Eye, EyeOff, Image as ImageIcon, Package, Square, Trash2, Type } from 'lucide-react';
import { useRef } from 'react';
import { useEditorStore } from '../store/useEditorStore';
import type { ElementKind } from '../types';

const KIND: Record<ElementKind, { label: string; Icon: typeof Type }> = {
  text: { label: 'Texte', Icon: Type },
  shape: { label: 'Forme', Icon: Square },
  image: { label: 'Image', Icon: ImageIcon },
  product: { label: 'Produit', Icon: Package },
};

export function LayersPanel() {
  const { elements, selectedId } = useEditorStore();
  const { select, toggleVisible, moveLayer, removeElement, addText, addShape, addProduct, addImage } =
    useEditorStore();
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => addImage(String(reader.result), file.name.replace(/\.[^.]+$/, ''));
    reader.readAsDataURL(file);
  };

  const adders = [
    { label: 'Texte', Icon: Type, run: addText },
    { label: 'Forme', Icon: Square, run: addShape },
    { label: 'Image', Icon: ImageIcon, run: () => fileRef.current?.click() },
    { label: 'Produit', Icon: Package, run: addProduct },
  ];

  return (
    <aside className="flex min-h-0 flex-col gap-2.5 rounded-[26px] bg-white p-4">
      <h2 className="text-[15px] font-semibold">Calques</h2>

      <ul className="flex min-h-0 flex-col gap-2 overflow-y-auto">
        {[...elements].reverse().map((el) => {
          const { label, Icon } = KIND[el.kind];
          const on = el.id === selectedId;
          return (
            <li
              key={el.id}
              className={`flex h-[46px] items-center gap-2 rounded-[14px] px-2.5 text-[13px] font-medium ${
                on ? 'bg-[#222] text-white' : 'bg-[#f3f3f3]'
              } ${el.visible ? '' : 'opacity-50'}`}
            >
              <button type="button" onClick={() => select(el.id)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                <Icon size={18} className="shrink-0" />
                <span className="min-w-0">
                  <span className="block truncate">{el.name}</span>
                  <em className="block text-[11px] not-italic opacity-65">{label}</em>
                </span>
              </button>
              {on && (
                <>
                  <button type="button" aria-label="Monter" onClick={() => moveLayer(el.id, 1)}><ChevronUp size={16} /></button>
                  <button type="button" aria-label="Descendre" onClick={() => moveLayer(el.id, -1)}><ChevronDown size={16} /></button>
                  <button type="button" aria-label="Supprimer" onClick={() => removeElement(el.id)}><Trash2 size={16} /></button>
                </>
              )}
              <button type="button" aria-label={el.visible ? 'Masquer' : 'Afficher'} onClick={() => toggleVisible(el.id)}>
                {el.visible ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-1.5 text-[13px] font-semibold">Ajouter</h3>
      <div className="mt-auto grid grid-cols-4 gap-1.5">
        {adders.map(({ label, Icon, run }) => (
          <button
            key={label}
            type="button"
            onClick={run}
            className="flex h-[54px] flex-col items-center justify-center gap-[3px] rounded-[14px] bg-[#f3f3f3] text-[11px] font-medium hover:bg-[#e8e8e8]"
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </aside>
  );
}
