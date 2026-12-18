import { ProviderApi } from "@/interfaces/provider.interface";

interface Props {
  details: ProviderApi;
  onClose: () => void;
}

export function ProviderDetails({ details, onClose }: Props) {
  const initials = details.nom?.trim().charAt(0).toUpperCase() || "F";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Carte 1 : identité du fournisseur */}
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
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>

        <div className="items-start mt-4">
          <p className="text-2xl font-semibold">{details.nom}</p>
          <div className="flex flex-row gap-2 flex-wrap">
            <p className="bg-[#1E1E1E] mt-2 text-white text-xs px-3 py-1.5 rounded-full">
              Fournisseur
            </p>
            {details.telephone && (
              <p className="bg-gray-200 mt-2 text-zinc-950 text-xs px-3 py-1.5 rounded-full">
                {details.telephone}
              </p>
            )}
          </div>
          <div className="items-start mt-4">
            <p className="text-xs font-semibold">Adresse</p>
            <p className="text-xs text-gray-600 mt-2">
              {details.adresse || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Colonne 2 : coordonnées + produits fournis */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-row gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm flex-1">
            <p className="font-semibold">Téléphone</p>
            <p className="text-sm font-medium text-gray-500 mt-1">
              {details.telephone || "-"}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm flex-1">
            <p className="font-semibold">Email</p>
            <p className="text-sm font-medium text-gray-500 mt-1">
              {details.email || "-"}
            </p>
          </div>
        </div>

        <div className="bg-[#222222] rounded-3xl p-5 shadow-sm flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-white">Produits fournis</p>
            <span className="bg-[#d9ef6b] text-[#1E1E1E] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {details.produits.length}
            </span>
          </div>

          {details.produits.length === 0 ? (
            <p className="text-sm text-gray-500 mt-3">Aucun</p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {details.produits.map((produit) => {
                const productInitial =
                  produit.nom?.trim().charAt(0).toUpperCase() || initials;

                return (
                  <li key={produit.id} className="list-none">
                    <div className="flex items-center gap-3">
                      <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#d9ef6b] text-base font-bold text-[#222]">
                        {productInitial}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[15px] font-semibold text-white">
                          {produit.nom}
                        </span>
                        <span className="text-[13px] text-[#9ca3af]">
                          {produit.code}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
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