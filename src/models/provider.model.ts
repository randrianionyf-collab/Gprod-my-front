export interface ProviderForm {
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
}

export interface ProviderPayload {
  nom: string;
  email: string | null;
  telephone: string | null;
  adresse: string | null;
}

export const emptyProviderForm: ProviderForm = {
  nom: "",
  email: "",
  telephone: "",
  adresse: "",
};
