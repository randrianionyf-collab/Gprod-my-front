import { useCallback, useEffect, useState } from "react";
import { ClientApi } from "@/interfaces/client.interface";
import { ClientForm } from "@/models/client.model";
import { clientService } from "@/services/client.service";

export function useClients() {
  const [clients, setClients] = useState<ClientApi[]>([]);
  const [details, setDetails] = useState<ClientApi | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setClients(await clientService.getAll());
    } catch {
      setError("Impossible de charger les clients");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(id: string | null, form: ClientForm) {
    setError("");

    try {
      if (id) {
        await clientService.update(id, form);
      } else {
        await clientService.create(form);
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
      await clientService.remove(id);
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
      setDetails(await clientService.getById(id));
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
    clients,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError
  };
}