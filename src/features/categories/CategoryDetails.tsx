import { CategoryApi } from "@/interfaces/category.interface";

interface Props {
  details: CategoryApi;
  onClose: () => void;
}

export function CategoryDetails({ details, onClose }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Carte 1 : identité du produit */}
      <div className="bg-white rounded-3xl p-5 shadow-sm">
        <div className="relative h-50 rounded-2xl bg-[#d9ef6b] flex items-center justify-center">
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

        <div className="items-start mt-4">
          <p className="text-2xl font-semibold">{details.nom}</p>
          <div className="flex flex-row gap-2">
            <p className="bg-gray-200 mt-2 text-zinc-950 text-xs px-3 py-1.5 rounded-full">
              {details.code}
            </p>
          </div>
          <div className="items-start mt-4">
            <p className="text-xs font-semibold">Description</p>
            <p className="text-xs text-gray-600 mt-2">
              {details.description || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Colonne 2 : prix + fournisseurs */}
      <div className="flex flex-col gap-5">

        <div className="flex flex-row gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <p className="font-semibold">Parent</p>
            <span className="text-ms text-gray-600">
              {details.parent ? details.parent.nom : "Aucun"}
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <p className="font-medium">Nombre de produits</p>
            <p>
              <span className="text-2xl font-semibold">{details.produits.length}</span>
            </p>
          </div>
        </div>

        <div className="bg-[#222222] rounded-3xl p-5 shadow-sm flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-white">Sous-catégories :</p>
            <span className=" top-0.5 bg-[#d9ef6b] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {details.sousCategories.length}
            </span>
          </div>

          {details.sousCategories.length === 0 ? (
            <p className="text-sm text-gray-500 mt-3">Aucun</p>
          ) : (
            <div className="mt-3 gap-2">
              {details.sousCategories.map((sousCategorie) => (
                <li
                  key={sousCategorie.id}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#d9ef6b] text-base font-bold text-[#222]">
                      C
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[15px] font-semibold text-white">
                        {sousCategorie.nom}
                      </span>
                      <span className="text-[13px] text-[#5f5f5f]">{sousCategorie.code}</span>
                    </div>

                  </div>
                </li>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={onClose}
        className="lg:col-span-3 justify-self-end bg-[#d9ef6b] text-[#1E1E1E] font-bold rounded-full px-6 py-3 cursor-pointer"
      >
        Fermer
      </button>
    </div>
  );
}