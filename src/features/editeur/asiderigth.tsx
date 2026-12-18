
"use client";

import { Type, Square } from "lucide-react";

export default function AsideRigth({
  addText,
  addRectangle,
}) {
  const tools = [
    {
      label: "Ajouter un texte",
      icon: Type,
      action: addText,
    },
    {
      label: "Ajouter un rectangle",
      icon: Square,
      action: addRectangle,
    },
  ];

  return (
    <aside className="w-16 md:w-56 shrink-0 bg-white border-r p-3">

      <h2 className="hidden md:block text-xs font-semibold text-slate-400 uppercase mb-4">
        Outils
      </h2>

      <div className="flex flex-col gap-2">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            // biome-ignore lint/a11y/useButtonType: <explanation>
            <button
              key={tool.label}
              onClick={tool.action}
              title={tool.label}
              className="flex items-center justify-center md:justify-start gap-3 p-3 rounded-lg text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition"
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>

    </aside>
  );
}
