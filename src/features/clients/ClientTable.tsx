import { ClientApi } from "@/interfaces/client.interface";
import Pagination from "@/components/common/pagination/pagination";
import { usePagination } from "@/hooks/usePagination";

interface Props {
  clients: ClientApi[];
  onDetails: (id: string) => void;
  onEdit: (client: ClientApi) => void;
  onDelete: (id: string) => void;
}

// Palette de couleurs alignée sur le style des cartes Produits et Catégories
const CARD_THEMES = [
  { bg: "bg-[#C7C4F8]", accent: "bg-[#9E97F0]" }, // Lavande
  { bg: "bg-[#D9F473]", accent: "bg-[#222222]" }, // Vert lime
  { bg: "bg-[#EAEAEA]", accent: "bg-[#B5B5B5]" }, // Gris clair
];

export function ClientTable({
  clients,
  onDetails,
  onEdit,
  onDelete,
}: Props) {

  const { paginatedItems, page, setPage, totalPages } = usePagination(clients,8);
  
  if (clients.length === 0) {
    return (
      <div className="mt-4 rounded-[22px] border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
        Aucun client enregistré pour le moment.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        { paginatedItems.map((client, index) => {
          const theme = CARD_THEMES[index % CARD_THEMES.length];
  
          return (
            <div
              key={client.id}
              className="group bg-white rounded-[22px] p-3 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* ZONE SUPÉRIEURE COLORÉE + ICÔNE */}
              <div>
                <div
                  onClick={() => onDetails(client.id)}
                  className={`relative h-28 rounded-[16px] ${theme.bg} flex items-center justify-center cursor-pointer transition-transform group-hover:scale-[0.99]`}
                >
                  {/* Icône Utilisateur / Client */}
                  <svg
                    className="w-8 h-8 text-[#1E1E1E]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
  
                {/* NOM & COORDONNÉES */}
                <div className="mt-3 px-1">
                  <h3
                    onClick={() => onDetails(client.id)}
                    className="font-bold text-[15px] text-[#1E1E1E] truncate cursor-pointer hover:underline"
                    title={client.nom}
                  >
                    {client.nom}
                  </h3>
  
                  <p
                    className="text-xs text-gray-500 mt-1 truncate"
                    title={client.email || "Aucun email"}
                  >
                    {client.email || "Aucun email"}
                  </p>
                </div>
              </div>
  
              {/* PIED DE CARTE : TÉLÉPHONE & ACTIONS */}
              <div className="mt-4 pt-2.5 border-t border-gray-100 flex items-end justify-between px-1">
                <div className="min-w-0 pr-2">
                  <div className="text-[11px] text-gray-400">Téléphone</div>
                  <div className="font-semibold text-xs text-[#1E1E1E] mt-0.5 truncate">
                    {client.telephone || "-"}
                  </div>
                </div>
  
                {/* BOUTONS D'ACTIONS (Détails, Modifier, Supprimer) */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onDetails(client.id)}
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
                    onClick={() => onEdit(client)}
                    title="Modifier"
                    className="w-7 h-7 rounded-full bg-gray-50 hover:bg-[#D9F473] text-gray-700 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                    </svg>
                  </button>
  
                  <button
                    type="button"
                    onClick={() => onDelete(client.id)}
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
          );
        })}
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}