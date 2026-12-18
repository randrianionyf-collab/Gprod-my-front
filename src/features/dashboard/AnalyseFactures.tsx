"use client";

import React, { useState } from "react";

interface AnalyseFacturesProps {
  emises: number;
  tauxPayees: number;
  donneesMensuelles: {
    mois: string;
    val1: number;
    val2: number;
    actif?: boolean;
  }[];
}

export function AnalyseFactures(props: AnalyseFacturesProps) {
  const [periode, setPeriode] = useState<"Mensuel" | "Annuel">("Mensuel");

  return (
    <div className="bg-[#1C1C1E] rounded-[24px] p-6 text-white flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D7E866]" />
            <h3 className="font-medium text-[15px] text-white">
              Factures
            </h3>
          </div>

          <button
            onClick={() =>
              setPeriode(periode === "Mensuel" ? "Annuel" : "Mensuel")
            }
            className="bg-[#2C2C2E] hover:bg-[#3A3A3C] text-gray-300 text-xs px-3.5 py-1.5 rounded-full transition"
          >
            {periode}
          </button>
        </div>
        <div className="flex items-center gap-10 mb-6">
          <div className="border-l-[3px] border-[#D7E866] pl-3">
            <p className="text-2xl font-semibold leading-none">{props.emises}</p>
            <p className="text-[11px] text-gray-400 mt-1">Nombre de facture</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-3 items-end h-[145px] pt-4">
        {props.donneesMensuelles.map((item) => (
          <div
            key={item.mois}
            className="flex flex-col items-center h-full justify-end group"
          >
            <div className="flex items-end gap-1.5 h-[115px] w-full justify-center">
              <div
                style={{ height: `${item.val1}%` }}
                className={`w-3 rounded-full transition-all duration-300 ${
                  item.actif
                    ? "bg-[#D7E866]"
                    : "bg-[#656F2D] group-hover:bg-[#8A973D]"
                }`}
              />
              <div
                style={{ height: `${item.val2}%` }}
                className={`w-3 rounded-full transition-all duration-300 ${
                  item.actif
                    ? "bg-[#B4A9F8]"
                    : "bg-[#524C7A] group-hover:bg-[#736BA8]"
                }`}
              />
            </div>
            <span
              className={`text-[11px] mt-2.5 ${
                item.actif ? "text-white font-semibold" : "text-gray-400"
              }`}
            >
              {item.mois}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}