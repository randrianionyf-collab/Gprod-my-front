
"use client";

import { useState } from "react";
import CanvasEditor from "@/components/common/editor/CanvasEditor";
import AsideLeft from "./asideleft";
import AsideRigth from "./asiderigth";

export default function EditorPage() {
  const [texts, setTexts] = useState([]);
  const [rectangle, setRectangle] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  // Ajouter un texte
  const addText = () => {
    const item = {
      id: Date.now(),
      text: "Nouveau texte",
      x: 100,
      y: 100,
      fontSize: 24,
      fill: "#000000",
    };

    setTexts((prev) => [...prev, item]);
    setSelectedId(item.id);
  };

  // Ajouter un rectangle
  const addRectangle = () => {
    const item = {
      id: Date.now(),
      x: 100,
      y: 100,
      width: 100,
      height: 100,
      fill: "#6366f1",
      stroke : "#000",
      strokeWidth : 2 
    };

    setRectangle((prev) => [...prev, item]);
    setSelectedId(item.id);
  };

  // Identifier l'élément sélectionné
  const selectedText = texts.find(
    (item) => item.id === selectedId
  );

  const selectedRectangle = rectangle.find(
    (item) => item.id === selectedId
  );

  // Supprimer l'élément sélectionné
  const deleteElement = () => {
    setTexts((prev) => prev.filter(
      (item) => item.id !== selectedId
    ));

    setRectangle((prev) => prev.filter(
      (item) => item.id !== selectedId
    ));

    setSelectedId(null);
  };

  return (
    <main className="h-screen flex flex-col bg-slate-100 overflow-hidden">

      {/* Header */}
      <header className="h-14 shrink-0 bg-white border-b flex items-center justify-between px-5">
        <h1 className="font-bold text-lg text-slate-800">
          Mini Editor
        </h1>

        <button
          onClick={deleteElement}
          disabled={!selectedId}
          className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Supprimer
        </button>
      </header>

      {/* Editor */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        <AsideRigth
          addText={addText}
          addRectangle={addRectangle}
        />

        <section className="flex-1 min-w-0">
          <CanvasEditor
            texts={texts}
            setTexts={setTexts}
            rectangle={rectangle}
            setRectangle={setRectangle}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
          />
        </section>

        <AsideLeft
          selectedText={selectedText}
          selectedRectangle={selectedRectangle}
          setTexts={setTexts}
          setRectangle={setRectangle}
        />

      </div>
    </main>
  );
}
