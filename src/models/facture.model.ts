export interface FactureForm {
  clientId: string;
  montantTotal: string;
  statut: string;
  dateFacture: string;
}

export interface FacturePayload {
  clientId: string;
  montantTotal: number;
  statut: string;
  dateFacture: string | null;
}

export const emptyFactureForm: FactureForm = {
  clientId: "",
  montantTotal: "",
  statut: "en_attente",
  dateFacture: "",
};