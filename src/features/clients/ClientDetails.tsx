import { ClientApi } from "@/interfaces/client.interface";

interface Props {
  details: ClientApi;
  onClose: () => void;
}

export function ClientDetails({ details, onClose }: Props) {
  const initials =
    details.nom?.trim().charAt(0).toUpperCase() || "C";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Carte 1 : identité du client */}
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
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>

        <div className="items-start mt-4">
          <p className="text-2xl font-semibold">{details.nom}</p>
          <div className="flex flex-row gap-2">
            <p className="bg-[#1E1E1E] mt-2 text-white text-xs px-3 py-1.5 rounded-full">
              Client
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

      {/* Colonne 2 : coordonnées + contact */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-row gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <p className="font-semibold">Téléphone</p>
            <span className="text-xl font-semibold">
              {details.telephone || "-"}
            </span>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <p className="font-semibold">Email</p>
            <p>
              <span className="text-sm font-semibold break-all">
                {details.email || "-"}
              </span>
            </p>
          </div>
        </div>

        <div className="bg-[#222222] rounded-3xl p-5 shadow-sm flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-white">Coordonnées</p>
            <span className="top-0.5 bg-[#d9ef6b] text-xs font-semibold px-2.5 py-0.5 rounded-full">
              1
            </span>
          </div>

          <div className="mt-3 gap-2">
            <li className="list-none">
              <div className="flex items-center gap-3">
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#d9ef6b] text-base font-bold text-[#222]">
                  {initials}
                </span>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-white">
                    {details.nom}
                  </span>
                  <span className="text-[13px] text-[#5f5f5f]">
                    {details.email || "Aucun email"}
                  </span>
                </div>
              </div>
            </li>
          </div>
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