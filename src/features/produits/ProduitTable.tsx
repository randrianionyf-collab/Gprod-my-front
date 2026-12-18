import { ProduitApi } from "@/interfaces/produit.interface";
import Pagination from "@/components/common/pagination/pagination";
import { usePagination } from "@/hooks/usePagination";

interface Props {
  produits: ProduitApi[];
  onDetails: (id: string) => void;
  onEdit: (produit: ProduitApi) => void;
  onDelete: (id: string) => void;
}

// Palette de couleurs des visuels de cartes (comme sur la maquette)
const CARD_THEMES = [
  { bg: "bg-[#C7C4F8]", bar: "bg-[#9E97F0]" }, // Lavande
  { bg: "bg-[#D9F473]", bar: "bg-[#222222]" }, // Vert lime (utilisé aussi pour stock faible)
  { bg: "bg-[#EAEAEA]", bar: "bg-[#B5B5B5]" }, // Gris clair
];

export function ProduitTable({
  produits,
  onDetails,
  onEdit,
  onDelete,
}: Props) {

  const { paginatedItems, page, setPage, totalPages } = usePagination(produits,8);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {paginatedItems.map((produit, index) => {
          // Détection du stock faible (seuil ajustable, ex: <= 10)
          const isLowStock = produit.stock <= 10;
  
          // Choix de la couleur : vert lime si stock faible, sinon rotation sur la palette
          const theme = isLowStock
            ? CARD_THEMES[1]
            : CARD_THEMES[index % CARD_THEMES.length];
  
          // Calcul du pourcentage pour la barre de progression (basé sur un max théorique de 100)
          const stockPercentage = Math.min(Math.max((produit.stock / 100) * 100, 6), 100);
  
          return (
            <div
              key={produit.id}
              className="group bg-white rounded-[22px] p-3 border border-gray-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* ZONE SUPÉRIEURE COLORÉE + ICÔNE + BADGE */}
              <div>
                <div
                  onClick={() => onDetails(produit.id)}
                  className={`relative h-28 rounded-[16px] ${theme.bg} flex items-center justify-center`}
                >
                  {/* Badge "Stock faible" en haut à droite */}
                  {isLowStock && (
                    <span className="absolute top-2.5 right-2.5 bg-[#1E1E1E] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
                      Stock faible
                    </span>
                  )}
  
                  {/* Icône Cube 3D isométrique (identique à la maquette) */}
                  <svg
                    className="w-8 h-8 text-[#1E1E1E]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
  
                {/* TITRE, CODE & CATÉGORIE */}
                <div className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      onClick={() => onDetails(produit.id)}
                      className="font-bold text-[15px] text-[#1E1E1E] truncate cursor-pointer hover:underline"
                      title={produit.nom}
                    >
                      {produit.nom}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400 shrink-0">
                      #{produit.code}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {produit.categorie?.nom}
                  </p>
                </div>
              </div>
  
              {/* BARRE DE PROGRESSION DU STOCK */}
              <div className="mt-3 px-1">
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
                    style={{ width: `${stockPercentage}%` }}
                  />
                </div>
  
                {/* PIED DE CARTE : PRIX, STOCK ET ACTIONS */}
                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-end justify-between">
                  <div>
                    <div className="font-extrabold text-[15px] text-[#1E1E1E]">
                      {produit.prix.toLocaleString("fr-FR")} Ar
                    </div>
                    <div className="text-[11px] text-gray-400">
                      {produit.stock} en stock
                    </div>
                  </div>
  
                  {/* BOUTONS D'ACTIONS (Détails, Modifier, Supprimer) */}
                  <div className="flex items-center gap-1">
                    {/* Bouton Détails (Œil) */}
                    <button
                      type="button"
                      onClick={() => onDetails(produit.id)}
                      title="Détails"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
  
                    {/* Bouton Modifier (Crayon - style maquette) */}
                    <button
                      type="button"
                      onClick={() => onEdit(produit)}
                      title="Modifier"
                      className="w-7 h-7 rounded-full bg-gray-50 hover:bg-[#D9F473] text-gray-700 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
  
                    {/* Bouton Supprimer (Corbeille) */}
                    <button
                      type="button"
                      onClick={() => onDelete(produit.id)}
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