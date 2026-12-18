import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm, ClientPayload } from "@/models/client.model";

export function toClientForm(client: ClientApi): ClientForm {
  return {
    nom: client.nom,
    email: client.email ?? "",
    telephone: client.telephone ?? "",
    adresse: client.adresse ?? "",
  };
}

export function toClientPayload(form: ClientForm): ClientPayload {
  return {
    nom: form.nom,
    email: form.email || null,
    telephone: form.telephone || null,
    adresse: form.adresse || null,
  };
}