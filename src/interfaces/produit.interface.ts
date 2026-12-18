export interface CategorieOptionApi {
  id: string;
  nom: string;
}

export interface FournisseurOptionApi {
  id: string;
  nom: string;
}

export interface ProduitImageApi {
  id: string;
  url: string;
}

export interface ProduitApi {
  id: string;
  code: string;
  nom: string;
  description: string | null;
  prix: number;
  stock: number;
  categorie: CategorieOptionApi;
  fournisseurs: FournisseurOptionApi[];
  images: ProduitImageApi[];
}