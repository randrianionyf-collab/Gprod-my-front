export interface ClientOptionApi {
  id: string;
  nom: string;
}

export interface FactureApi {
  id: string;
  numeroFacture: string;
  montantTotal: number;
  statut: string;
  dateFacture: string | null;
  client: ClientOptionApi;
}