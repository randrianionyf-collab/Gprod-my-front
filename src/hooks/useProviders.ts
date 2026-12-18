import { useCallback, useEffect, useState } from "react";
import { ProviderApi } from "@/interfaces/provider.interface";
import { ProviderForm } from "@/models/provider.model";
import { ProviderService } from "@/services/provider.service";

export function useProviders() {
  const [providers, setProviders] = useState<ProviderApi[]>([]);
  const [details, setDetails] = useState<ProviderApi | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setProviders(await ProviderService.getAll());
    } catch {
      setError("Impossible de charger les fournisseurs");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(id: string | null, form: ProviderForm) {
    setError("");

    try {
      if (id) {
        await ProviderService.update(id, form);
      } else {
        await ProviderService.create(form);
      }

      await load();
      return true;
    } catch {
      setError("Opération impossible (email invalide ?)");
      return false;
    }
  }

  async function remove(id: string) {
    setError("");

    try {
      await ProviderService.remove(id);
      setDetails((current) => (current?.id === id ? null : current));
      await load();
      return true;
    } catch {
      setError("Suppression impossible (client lié à des factures ?)");
      return false;
    }
  }

  async function fetchDetails(id: string) {
    setError("");

    try {
      setDetails(await ProviderService.getById(id));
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
    providers,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError,
  };
}