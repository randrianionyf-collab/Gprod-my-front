
"use client";

import { Settings2 } from "lucide-react";

export default function AsideLeft({
  selectedText,
  selectedRectangle,
  setTexts,
  setRectangle,
}) {
  // Modifier une propriété du texte
  const updateText = (key, value) => {
    setTexts((prev) =>
      prev.map((item) =>
        item.id === selectedText.id
          ? { ...item, [key]: value }
          : item
      )
    );
  };

  // Modifier une propriété du rectangle
  const updateRectangle = (key, value) => {
    setRectangle((prev) =>
      prev.map((item) =>
        item.id === selectedRectangle.id
          ? { ...item, [key]: value }
          : item
      )
    );
  };

  const inputClass = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500";

  return (
    <aside className="w-64 shrink-0 bg-white border-l p-4 overflow-y-auto">

      <div className="flex items-center gap-2 mb-6">
        <Settings2 size={19} className="text-indigo-600" />

        <h2 className="font-semibold text-slate-800">
          Propriétés
        </h2>
      </div>

      {/* Aucun élément sélectionné */}
      {!selectedText && !selectedRectangle && (
        <p className="text-sm text-slate-400 text-center mt-10">
          Sélectionnez un élément pour modifier ses propriétés.
        </p>
      )}

      {/* Propriétés du texte */}
      {selectedText && (
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase text-slate-400">
            Texte
          </p>
          <div>
            <label className="text-xs text-slate-500 block mb-2">
              Contenu
            </label>
            <textarea
              value={selectedText.text}
              onChange={(e) =>
                updateText("text", e.target.value)
              }
              className={inputClass}
              rows={3}
            />
          </div>

          <div>
            {/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
            <label className="text-xs text-slate-500 block mb-2">
              Taille du texte
            </label>
            <input
              type="number"
              min="8"
              max="200"
              value={selectedText.fontSize}
              onChange={(e) =>
                updateText(
                  "fontSize",
                  Math.max(0, Number(e.target.value))
                )
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500 block mb-2">
              Couleur
            </label>

            <input
              type="color"
              value={selectedText.fill}
              onChange={(e) =>
                updateText("fill", e.target.value)
              }
              className="w-full h-10 cursor-pointer rounded-lg"
            />
          </div>

        </div>
      )}

      {/* Propriétés du rectangle */}
      {selectedRectangle && (
        <div className="space-y-4">

          <p className="text-xs font-semibold uppercase text-slate-400">
            Rectangle
          </p>

          <div>
            <label className="text-xs text-slate-500 block mb-2">
              Largeur
            </label>

            <input
              type="number"
              value={selectedRectangle.width}
              onChange={(e) =>
                updateRectangle(
                  "width",
                  Math.max(0, Number(e.target.value))
                )
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-xs text-slate-500 block mb-2">
              Hauteur
            </label>

            <input
              type="number"
              value={selectedRectangle.height}
              onChange={(e) =>
                updateRectangle(
                  "height",
                  Math.max(0, Number(e.target.value))
                )
              }
              className={inputClass}
            />
          </div>

          <div>
            {/** biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
            <label className="text-xs text-slate-500 block mb-2">
              Couleur
            </label>

            <input
              type="color"
              value={selectedRectangle.fill}
              onChange={(e) =>
                updateRectangle("fill", e.target.value)
              }
              className="w-full h-10 cursor-pointer rounded-lg"
            />
          </div>

          <div>
            <label className="text-xs text-slate-500 block mb-2">
              Bordure
            </label>

            <input
              type="color"
              value={selectedRectangle.stroke}
              onChange={(e) =>
                updateRectangle("stroke", e.target.value)
              }
              className="w-full h-10 cursor-pointer rounded-lg"
            />
          </div>

          {/*<div>
            <label className="text-xs text-slate-500 block mb-2">
              Bordure épaisseur
            </label>

            <input
              type="number"
              value={selectedRectangle.strokeWidth}
              onChange={(e) =>
                updateRectangle("strokeWidth", e.target.value)
              }
              className={inputClass}
            />
            </div>*/}

        </div>
      )}

    </aside>
  );
}
