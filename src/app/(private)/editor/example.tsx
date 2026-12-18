
"use client";

import { useState } from "react";
import CanvasEditor from "@/components/common/editor/CanvasEditor";
import { Type } from "lucide-react";

export default function EditorPage() {
  const [texts, setTexts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const addText = () => {
    const newText = {
      id: Date.now(),
      text: "Nouveau texte",
      x: 100,
      y: 100,
      fontSize: 24,
      fill: "#000000",
    };

    setTexts((prev) => [...prev, newText]);
  };

  const selectedText = texts.find(
    (item) => item.id === selectedId
  );

  return (
    <main className="h-screen flex flex-col">

      <header className="h-14 border-b flex items-center px-5">
        Mini Editor
      </header>

      <div className="flex flex-1 overflow-hidden">

        <aside className="w-16 border-r flex justify-center py-5">
          <button onClick={addText}>
            <Type />
          </button>
        </aside>

        <section className="flex-1">
          <CanvasEditor
            texts={texts}
            setTexts={setTexts}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
          />
        </section>

        <aside className="w-60 border-l p-4">
          <h2 className="font-semibold mb-4">
            Propriétés
          </h2>

          {selectedText ? (
            <div className="space-y-4">

              <div>
                <label>Contenu</label>
                <input
                  className="border p-2 w-full rounded"
                  value={selectedText.text}
                  onChange={(e) =>
                    setTexts((prev) =>
                      prev.map((item) =>
                        item.id === selectedId
                          ? { ...item, text: e.target.value }
                          : item
                      )
                    )
                  }
                />
              </div>

              <div>
                <label>Taille</label>
                <input
                  type="number"
                  className="border p-2 w-full rounded"
                  value={selectedText.fontSize}
                  onChange={(e) =>
                    setTexts((prev) =>
                      prev.map((item) =>
                        item.id === selectedId
                          ? {
                              ...item,
                              fontSize: Number(e.target.value),
                            }
                          : item
                      )
                    )
                  }
                />
              </div>

              <div>
                <label>Couleur</label>
                <input
                  type="color"
                  value={selectedText.fill}
                  onChange={(e) =>
                    setTexts((prev) =>
                      prev.map((item) =>
                        item.id === selectedId
                          ? { ...item, fill: e.target.value }
                          : item
                      )
                    )
                  }
                />
              </div>

            </div>
          ) : (
            <p className="text-sm text-gray-400">
              Aucun objet sélectionné
            </p>
          )}
        </aside>

      </div>
    </main>
  );
}
