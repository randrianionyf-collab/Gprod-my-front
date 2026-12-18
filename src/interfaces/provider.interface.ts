export interface ProduitApi {
  id: string;
  code: string;
  nom: string;
}

export interface ProviderApi {
  id: string;
  nom: string;
  email: string | null;
  telephone: string | null;
  adresse: string | null;
  produits: ProduitApi[];
}