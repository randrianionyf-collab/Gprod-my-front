import { useCallback, useEffect, useState } from "react";
import { ClientOptionApi, FactureApi } from "@/interfaces/facture.interface";
import { FactureForm } from "@/models/facture.model";
import { factureService } from "@/services/facture.service";

export function useFactures() {
  const [factures, setFactures] = useState<FactureApi[]>([]);
  const [clients, setClients] = useState<ClientOptionApi[]>([]);
  const [details, setDetails] = useState<FactureApi | null>(null);
  const [error, setError] = useState("");

  const loadFactures = useCallback(async () => {
    try {
      setFactures(await factureService.getAll());
    } catch {
      setError("Impossible de charger les factures");
    }
  }, []);

  const loadClients = useCallback(async () => {
    try {
      setClients(await factureService.getClients());
    } catch {
      setError("Impossible de charger les clients");
    }
  }, []);

  useEffect(() => {
    loadFactures();
    loadClients();
  }, [loadFactures, loadClients]);

  async function save(id: string | null, form: FactureForm) {
    setError("");

    try {
      if (id) {
        await factureService.update(id, form);
      } else {
        await factureService.create(form);
      }

      await loadFactures();
      return true;
    } catch {
      setError("Opération impossible");
      return false;
    }
  }

  async function remove(id: string) {
    setError("");

    try {
      await factureService.remove(id);
      setDetails((current) => (current?.id === id ? null : current));
      await loadFactures();
      return true;
    } catch {
      setError("Suppression impossible");
      return false;
    }
  }

  async function fetchDetails(id: string) {
    setError("");

    try {
      setDetails(await factureService.getById(id));
    } catch {
      setError("Impossible de charger les détails");
    }
  }

  function clearDetails() {
    setDetails(null);
  }

  function clearError(){
    setError("");
  }

  return {
    factures,
    clients,
    details,
    error,
    save,
    remove,
    fetchDetails,
    clearDetails,
    clearError,
  };
}