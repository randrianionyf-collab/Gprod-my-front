import { useCallback, useEffect, useState } from "react";
import { CategoryApi } from "@/interfaces/category.interface";
import { CategoryForm } from "@/models/category.model";
import { categoryService } from "@/services/category.service";

export function useCategories() {
  const [categories, setCategories] = useState<CategoryApi[]>([]);
  const [details, setDetails] = useState<CategoryApi | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setCategories(await categoryService.getAll());
    } catch {
      setError("Impossible de charger les catégories");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(id: string | null, form: CategoryForm) {
    setError("");

    try {
      if (id) {
        await categoryService.update(id, form);
      } else {
        await categoryService.create(form);
      }

      await load();
      return true;
    } catch {
      setError("Opération impossible (code déjà utilisé ? 2 à 20 caractères)");
      return false;
    }
  }

  async function remove(id: string) {
    setError("");

    try {
      await categoryService.remove(id);
      setDetails((current) => (current?.id === id ? null : current));
      await load();
      return true;
    } catch {
      setError("Suppression impossible (catégorie liée à des produits ?)");
      return false;
    }
  }

  async function fetchDetails(id: string) {
    setError("");

    try {
      setDetails(await categoryService.getById(id));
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
    categories,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError,
  };
}