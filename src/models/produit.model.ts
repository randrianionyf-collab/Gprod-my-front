export interface ProduitForm {
  code: string;
  nom: string;
  description: string;
  prix: string;
  stock: string;
  categorieId: string;
  fournisseurIds: string[];
}

export interface ProduitPayload {
  code: string;
  nom: string;
  description: string;
  prix: number;
  stock: number;
  categorieId: string;
  fournisseurIds: string[];
}

export const emptyProduitForm: ProduitForm = {
  code: "",
  nom: "",
  description: "",
  prix: "",
  stock: "0",
  categorieId: "",
  fournisseurIds: [],
};