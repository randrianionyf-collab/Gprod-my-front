import { FactureApi } from "@/interfaces/facture.interface";
import Pagination from "@/components/common/pagination/pagination";
import { usePagination } from "@/hooks/usePagination";

interface Props {
  factures: FactureApi[];
  onDetails: (id: string) => void;
  onEdit: (facture: FactureApi) => void;
  onDelete: (id: string) => void;
}

const CARD_THEMES = [
  { bg: "bg-[#C7C4F8]", bar: "bg-[#9E97F0]" },
  { bg: "bg-[#D9F473]", bar: "bg-[#222222]" },
  { bg: "bg-[#EAEAEA]", bar: "bg-[#B5B5B5]" },
];

export function FactureTable({
  factures,
  onDetails,
  onEdit,
  onDelete,
}: Props) {

  const { paginatedItems, page, setPage, totalPages } = usePagination(factures,8);
  
  if (factures.length === 0) {
    return (
      <div className="mt-4 bg-white rounded-[22px] p-8 border border-gray-100 text-center text-sm text-gray-500">
        Aucune facture trouvée.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {paginatedItems.map((facture, index) => {
          const isUnpaid = facture.statut?.toLowerCase().includes("impay") || facture.statut?.toLowerCase().includes("attente");
          const theme = isUnpaid
            ? CARD_THEMES[1]
            : CARD_THEMES[index % CARD_THEMES.length];
  
          return (
            <div
              key={facture.id}
              className="group bg-white rounded-[22px] p-3 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => onDetails(facture.id)}
                  className={`relative h-28 rounded-[16px] ${theme.bg} flex items-center justify-center cursor-pointer transition-transform group-hover:scale-[0.99]`}
                >
                  {isUnpaid && (
                    <span className="absolute top-2.5 right-2.5 bg-[#1E1E1E] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                      {facture.statut}
                    </span>
                  )}
  
                  <svg
                    className="w-8 h-8 text-[#1E1E1E]"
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
                  </svg>
                </div>
  
                <div className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      onClick={() => onDetails(facture.id)}
                      className="font-bold text-[15px] text-[#1E1E1E] truncate cursor-pointer hover:underline"
                      title={facture.client?.nom}
                    >
                      {facture.client?.nom ?? "Client inconnu"}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400 shrink-0">
                      #{facture.numeroFacture}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {facture.statut}
                  </p>
                </div>
              </div>
  
              <div className="mt-3 px-1">
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${theme.bar} w-3/4`}
                  />
                </div>
  
                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-end justify-between">
                  <div>
                    <div className="font-extrabold text-[15px] text-[#1E1E1E]">
                      {(facture.montantTotal ?? 0).toLocaleString("fr-FR")} Ar
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Facture
                    </div>
                  </div>
  
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onDetails(facture.id)}
                      title="Détails"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
  
                    <button
                      type="button"
                      onClick={() => onEdit(facture)}
                      title="Modifier"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-[#D9F473] text-gray-700 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
  
                    <button
                      type="button"
                      onClick={() => onDelete(facture.id)}
                      title="Supprimer"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-red-100 text-gray-500 hover:text-red-600 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}
