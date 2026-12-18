export interface ClientForm {
  nom: string;
  email: string;
  telephone: string;
  adresse: string;
}

export interface ClientPayload {
  nom: string;
  email: string | null;
  telephone: string | null;
  adresse: string | null;
}

export const emptyClientForm: ClientForm = {
  nom: "",
  email: "",
  telephone: "",
  adresse: "",
};