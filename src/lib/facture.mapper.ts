import { FactureApi } from "@/interfaces/facture.interface";
import { FactureForm, FacturePayload } from "@/models/facture.model";

export function toFactureForm(facture: FactureApi): FactureForm {
  return {
    clientId: facture.client.id,
    montantTotal: String(facture.montantTotal),
    statut: facture.statut,
    dateFacture: facture.dateFacture ? facture.dateFacture.slice(0, 10) : "",
  };
}

export function toFacturePayload(form: FactureForm): FacturePayload {
  return {
    clientId: form.clientId,
    montantTotal: Number(form.montantTotal),
    statut: form.statut,
    dateFacture: form.dateFacture || null,
  };
}