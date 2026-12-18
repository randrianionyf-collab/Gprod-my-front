import { useCallback, useEffect, useState } from "react";
import {
  CategorieOptionApi,
  FournisseurOptionApi,
  ProduitApi,
} from "@/interfaces/produit.interface";
import { ProduitForm } from "@/models/produit.model";
import { produitService } from "@/services/produit.service";

export function useProduits() {
  const [produits, setProduits] = useState<ProduitApi[]>([]);
  const [categories, setCategories] = useState<CategorieOptionApi[]>([]);
  const [fournisseurs, setFournisseurs] = useState<FournisseurOptionApi[]>([]);
  const [details, setDetails] = useState<ProduitApi | null>(null);
  const [error, setError] = useState("");

  const loadProduits = useCallback(async () => {
    try {
      setProduits(await produitService.getAll());
    } catch {
      setError("Impossible de charger les produits");
    }
  }, []);

  const loadOptions = useCallback(async () => {
    try {
      const [categoriesData, fournisseursData] = await Promise.all([
        produitService.getCategories(),
        produitService.getFournisseurs(),
      ]);

      setCategories(categoriesData);
      setFournisseurs(fournisseursData);
    } catch {
      setError("Impossible de charger les catégories ou les fournisseurs");
    }
  }, []);

  useEffect(() => {
    loadProduits();
    loadOptions();
  }, [loadProduits, loadOptions]);

  async function save(id: string | null, form: ProduitForm) {
    setError("");

    try {
      if (id) {
        await produitService.update(id, form);
      } else {
        await produitService.create(form);
      }

      await loadProduits();
      return true;
    } catch {
      setError("Opération impossible (code déjà utilisé ? 2 à 20 caractères)");
      return false;
    }
  }

  async function remove(id: string) {
    setError("");

    try {
      await produitService.remove(id);
      setDetails((current) => (current?.id === id ? null : current));
      await loadProduits();
      return true;
    } catch {
      setError("Suppression impossible");
      return false;
    }
  }

  async function fetchDetails(id: string) {
    setError("");

    try {
      setDetails(await produitService.getById(id));
    } catch {
      setError("Impossible de charger les détails");
    }
  }

  function clearDetails() {
    setDetails(null);
  }
  
  function clearError() {
    setError("");
  }
  
  return {
    produits,
    categories,
    fournisseurs,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError, // ← nouveau
  };}