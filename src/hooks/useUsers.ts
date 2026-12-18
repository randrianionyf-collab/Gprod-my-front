import { useCallback, useEffect, useState } from "react";
import { UserApi } from "@/interfaces/user.interface";
import { UserForm } from "@/models/user.model";
import { userService } from "@/services/user.service";

export function useUsers() {
  const [users, setUsers] = useState<UserApi[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setUsers(await userService.getAll());
    } catch {
      setError("Impossible de charger les utilisateurs");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(id: string | null, form: UserForm) {
    setError("");

    try {
      if (id) {
        await userService.update(id, form);
      } else {
        await userService.create(form);
      }

      await load();
      return true;
    } catch {
      setError("Opération impossible (email déjà utilisé ?)");
      return false;
    }
  }

  async function remove(id: string) {
    setError("");

    try {
      await userService.remove(id);

      await load();
      return true;
    } catch {
      setError("Suppression impossible");
      return false;
    }
  }

  function clearError(){
    setError("");
  }

  return { users, error, save, remove, clearError };
}