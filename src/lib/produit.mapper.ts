import { ProduitApi } from "@/interfaces/produit.interface";
import { ProduitForm, ProduitPayload } from "@/models/produit.model";

export function toProduitForm(produit: ProduitApi): ProduitForm {
  return {
    code: produit.code,
    nom: produit.nom,
    description: produit.description ?? "",
    prix: String(produit.prix),
    stock: String(produit.stock),
    categorieId: produit.categorie.id,
    fournisseurIds: produit.fournisseurs.map((fournisseur) => fournisseur.id),
  };
}

export function toProduitPayload(form: ProduitForm): ProduitPayload {
  return {
    code: form.code,
    nom: form.nom,
    description: form.description,
    prix: Number(form.prix),
    stock: Number(form.stock),
    categorieId: form.categorieId,
    fournisseurIds: form.fournisseurIds,
  };
}