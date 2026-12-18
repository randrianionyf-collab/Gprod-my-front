export interface CategoryApi {
  id: string;
  code: string;
  nom: string;
  description: string | null;
  parent: CategoryApi | null;
  sousCategories: CategoryApi[];
  produits: unknown[];
}