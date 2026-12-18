import { CategoryApi } from "@/interfaces/category.interface";
import Pagination from "@/components/common/pagination/pagination";
import { usePagination } from "@/hooks/usePagination";

interface Props {
  categories: CategoryApi[];
  onDetails: (id: string) => void;
  onEdit: (category: CategoryApi) => void;
  onDelete: (id: string) => void;
}

// Palette de couleurs alignée sur le style des cartes produits
const CARD_THEMES = [
  { bg: "bg-[#C7C4F8]", accent: "bg-[#9E97F0]" }, // Lavande
  { bg: "bg-[#D9F473]", accent: "bg-[#222222]" }, // Vert lime
  { bg: "bg-[#EAEAEA]", accent: "bg-[#B5B5B5]" }, // Gris clair
];

export function CategoryTable({
  categories,
  onDetails,
  onEdit,
  onDelete,
}: Props) {

  const { paginatedItems, page, setPage, totalPages } = usePagination(categories,8);
  if (categories.length === 0) {
    return (
      <div className="mt-4 rounded-[22px] border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
        Aucune catégorie disponible pour le moment.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {paginatedItems.map((categorie, index) => {
          const theme = CARD_THEMES[index % CARD_THEMES.length];
          const hasParent = Boolean(categorie.parent?.nom);
  
          return (
            <div
              key={categorie.id}
              className="group bg-white rounded-[22px] p-3 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* ZONE SUPÉRIEURE COLORÉE + ICÔNE + BADGE PARENT */}
              <div>
                <div
                  onClick={() => onDetails(categorie.id)}
                  className={`relative h-28 rounded-[16px] ${theme.bg} flex items-center justify-center cursor-pointer transition-transform group-hover:scale-[0.99]`}
                >
                  {hasParent && (
                    <span className="absolute top-2.5 right-2.5 bg-[#1E1E1E] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full max-w-[140px] truncate">
                      Parent : {categorie.parent?.nom}
                    </span>
                  )}
  
                  {/* Icône Dossier / Catégorie */}
                  <svg
                    className="w-8 h-8 text-[#1E1E1E]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
  
                {/* TITRE, CODE & DESCRIPTION / PARENT */}
                <div className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      onClick={() => onDetails(categorie.id)}
                      className="font-bold text-[15px] text-[#1E1E1E] truncate cursor-pointer hover:underline"
                      title={categorie.nom}
                    >
                      {categorie.nom}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400 shrink-0">
                      #{categorie.code}
                    </span>
                  </div>
  
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {categorie.description || "Aucune description"}
                  </p>
                </div>
              </div>
  
              {/* PIED DE CARTE : HIÉRARCHIE & ACTIONS */}
              <div className="mt-4 pt-2.5 border-t border-gray-100 flex items-end justify-between px-1">
                <div>
                  <div className="text-[11px] text-gray-400">Catégorie parente</div>
                  <div className="font-semibold text-xs text-[#1E1E1E] mt-0.5">
                    {categorie.parent ? categorie.parent.nom : "Aucune (Racine)"}
                  </div>
                </div>
  
                {/* BOUTONS D'ACTIONS (Détails, Modifier, Supprimer) */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onDetails(categorie.id)}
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
                    onClick={() => onEdit(categorie)}
                    title="Modifier"
                    className="w-7 h-7 rounded-full bg-gray-50 hover:bg-[#D9F473] text-gray-700 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                    </svg>
                  </button>
  
                  <button
                    type="button"
                    onClick={() => onDelete(categorie.id)}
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
