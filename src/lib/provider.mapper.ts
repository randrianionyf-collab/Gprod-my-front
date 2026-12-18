import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm, ProviderPayload } from "@/models/provider.model";

export function toProviderForm(provider: ProviderApi): ProviderForm {
  return {
    nom: provider.nom,
    email: provider.email ?? "",
    telephone: provider.telephone ?? "",
    adresse: provider.adresse ?? "",
  };
}

export function toProviderPayload(form: ProviderForm): ProviderPayload {
  return {
    nom: form.nom,
    email: form.email || null,
    telephone: form.telephone || null,
    adresse: form.adresse || null,
  };
}