export interface FactureApi {
  id: string;
  numeroFacture: string;
  montantTotal: number;
  statut: string;
}

export interface ClientApi {
  id: string;
  nom: string;
  email: string | null;
  telephone: string | null;
  adresse: string | null;
  factures: FactureApi[];
}