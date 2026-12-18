import { useCallback, useState } from "react";

// remove = la fonction remove() du hook de la page (useProduits, useClients...)
export function useConfirmDelete(remove: (id: string) => Promise<boolean>) {
  const [targetId, setTargetId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // Ouvre le dialogue pour l'élément cliqué
  const ask = useCallback((id: string) => {
    setFailed(false);
    setTargetId(id);
  }, []);

  // Ferme le dialogue (impossible pendant la suppression)
  const cancel = useCallback(() => {
    if (!loading) {
      setTargetId(null);
    }
  }, [loading]);

  // Supprime : le dialogue ne se ferme que si la suppression a réussi
  async function confirm() {
    if (targetId === null) {
      return;
    }

    setLoading(true);
    const success = await remove(targetId);
    setLoading(false);

    if (success) {
      setTargetId(null);
    } else {
      setFailed(true);
    }
  }

  return { open: targetId !== null, loading, failed, ask, cancel, confirm };
}