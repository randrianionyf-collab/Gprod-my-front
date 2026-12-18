import { useCallback, useState } from "react";

export type ModalState<T> =
  | { mode: "create" }
  | { mode: "edit"; item: T }
  | { mode: "details"; id: string }
  | null;

export function useEntityModal<T>() {
  const [modal, setModal] = useState<ModalState<T>>(null);

  const openCreate = useCallback(() => setModal({ mode: "create" }), []);

  const openEdit = useCallback(
    (item: T) => setModal({ mode: "edit", item }),
    []
  );

  const openDetails = useCallback(
    (id: string) => setModal({ mode: "details", id }),
    []
  );

  const close = useCallback(() => setModal(null), []);

  return { modal, openCreate, openEdit, openDetails, close };
}