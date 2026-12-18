import { FactureApi } from "@/interfaces/facture.interface";

interface Props {
  details: FactureApi;
  onClose: () => void;
  onGenerate: () => void;
}

export function FactureDetails({ details, onClose, onGenerate }: Props) {
  const clientInitial =
    details.client?.nom?.trim().charAt(0).toUpperCase() || "C";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Carte 1 : identité de la facture */}
      <div className="bg-white rounded-3xl p-5 shadow-sm">
        <div className="relative h-50 rounded-2xl bg-[#d9ef6b] flex items-center justify-center">
          <svg
            className="w-12 h-12 text-[#1E1E1E]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
        </div>

        <div className="items-start mt-4">
          <p className="text-2xl font-semibold">{details.numeroFacture}</p>
          <div className="flex flex-row gap-2 flex-wrap">
            <p className="bg-[#1E1E1E] mt-2 text-white text-xs px-3 py-1.5 rounded-full">
              {details.statut}
            </p>
            <p className="bg-gray-200 mt-2 text-zinc-950 text-xs px-3 py-1.5 rounded-full">
              {details.dateFacture || "-"}
            </p>
          </div>
          <div className="items-start mt-4">
            <p className="text-xs font-semibold">Client</p>
            <p className="text-xs text-gray-600 mt-2">
              {details.client?.nom || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Colonne 2 : montant total + résumé client */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-row gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm flex-1">
            <p className="font-semibold">Montant total</p>
            <span className="text-4xl font-semibold">
              {details.montantTotal.toLocaleString("fr-FR")}
            </span>
            <span className="text-sm text-gray-500"> Ar</span>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm flex-1">
            <p className="font-semibold">Statut</p>
            <p className="text-sm font-semibold mt-2">{details.statut}</p>
          </div>
        </div>

        <div className="bg-[#222222] rounded-3xl p-5 shadow-sm flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-white">Client associé</p>
            <span className="top-0.5 bg-[#d9ef6b] text-[#1E1E1E] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              1
            </span>
          </div>

          <div className="mt-3 gap-2">
            <li className="list-none">
              <div className="flex items-center gap-3">
                <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#d9ef6b] text-base font-bold text-[#222]">
                  {clientInitial}
                </span>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-white">
                    {details.client?.nom || "-"}
                  </span>
                  <span className="text-[13px] text-[#5f5f5f]">
                    Date : {details.dateFacture || "-"}
                  </span>
                </div>
              </div>
            </li>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 justify-self-end flex gap-3">
        <button
          onClick={onGenerate}
          className="bg-[#1E1E1E] text-white font-bold rounded-full px-6 py-3 cursor-pointer"
        >
          Générer la facture
        </button>
      
        <button
          onClick={onClose}
          className="bg-[#d9ef6b] text-[#1E1E1E] font-bold rounded-full px-6 py-3 cursor-pointer"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}