import { ProduitApi } from "@/interfaces/produit.interface";

interface Props {
  details: ProduitApi;
  onClose: () => void;
}

export function ProduitDetails({ details, onClose }: Props) {

  const initials = "F";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Carte 1 : identité du produit */}
      <div className="bg-white rounded-3xl p-5 shadow-sm">
        <div className="relative h-50 rounded-2xl bg-[#d9ef6b] flex items-center justify-center">
          {details.stock < 10 && (
            <span className="absolute top-2.5 right-2.5 bg-[#1E1E1E] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
              Stock faible
            </span>
          )}
          <svg
            className="w-12 h-12 text-[#1E1E1E]"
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

        <div className="items-start mt-4">
          <p className="text-2xl font-semibold">{details.nom}</p>
          <div className="flex flex-row gap-2">
            <p className="bg-[#1E1E1E] mt-2 text-white text-xs px-3 py-1.5 rounded-full">
              {details.categorie.nom}
            </p>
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
            <p className="font-semibold">Prix de vente</p>
            <span className="text-4xl font-semibold">
              {details.prix.toLocaleString("fr-FR")}
            </span>
            <span className="text-sm text-gray-500"> Ar / unité</span>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <p className="font-semibold">Stock</p>
            <p>
              <span className="text-4xl font-semibold">{details.stock}</span>
              <span className="text-sm text-gray-500"> unités</span>
            </p>
          </div>
        </div>

        <div className="bg-[#222222] rounded-3xl p-5 shadow-sm flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-white"> Contacts Fournisseurs</p>
            <span className=" top-0.5 bg-[#d9ef6b] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {details.fournisseurs.length}
            </span>
          </div>

          {details.fournisseurs.length === 0 ? (
            <p className="text-sm text-gray-500 mt-3">Aucun</p>
          ) : (
            <div className="mt-3 gap-2">
              {details.fournisseurs.map((fournisseur) => (
                <li
                  key={fournisseur.id}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#d9ef6b] text-base font-bold text-[#222]">
                      {initials}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[15px] font-semibold text-white">
                        {fournisseur.nom}
                      </span>
                      <span className="text-[13px] text-[#5f5f5f]">{fournisseur.email}</span>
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
