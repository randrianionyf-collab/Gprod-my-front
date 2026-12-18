"use client";
import { ChiffreAffaire } from "./ChiffreAffaire";
import { Produits } from "./Produites";
import { Clients } from "./Clients";
import { TauxPaiement } from "./TauxPaiement";
import { AnalyseFactures } from "./AnalyseFactures";
import { useClients } from "@/hooks/useClients";
import { useProduits } from "@/hooks/useProduits";
import { useUsers } from "@/hooks/useUsers";
import { useFactures } from "@/hooks/useFactures"

export default function CardDashboard() {

  const {factures } = useFactures();
  const { clients } = useClients();
  const { produits } = useProduits();
  const { users } = useUsers();
  const caData: ChiffreAffairesProps = {
    total: "",
    croissance: "",
    payees: "Fournisseur",
    enAttente: "Produits",
    impayees: "Client",
    categories: [],
  };

  const facturesData: AnalyseFacturesProps = {
    emises: factures.length,
    tauxPayees: 85,
    donneesMensuelles: [
      { mois: "Juin", val1: 58, val2: 28 },
      { mois: "Juil", val1: 72, val2: 32 },
      { mois: "Août", val1: 42, val2: 52 },
      { mois: "Sept", val1: 95, val2: 58, actif: true },
      { mois: "Oct", val1: 42, val2: 24 },
      { mois: "Nov", val1: 54, val2: 28 },
      { mois: "Déc", val1: 54, val2: 38 },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 py-5">
      <div className="lg:col-span-4">
        <ChiffreAffaire {...caData} />
      </div>

      <div className="lg:col-span-8 flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-5">
            <Produits enStock={produits.length} stockFaible={1} />
            <Clients actifs={clients.length} nouveaux={clients.length} />
          </div>

          <TauxPaiement taux={users.length} croissance="" />
        </div>

        <AnalyseFactures {...facturesData} />
      </div>
    </div>
  );
}