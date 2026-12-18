import type { AffichageSnapshot } from '../types';

const KEY = 'gprod:affichage:brouillon';

/**
 * Brouillon local pour l'instant.
 * Pour brancher l'API GProd, remplacer le corps par un appel axios (POST /affichages)
 * en gardant la même signature : le reste de la feature n'a pas à changer.
 */
export async function saveAffichage(snapshot: AffichageSnapshot): Promise<void> {
  localStorage.setItem(KEY, JSON.stringify(snapshot));
}

export async function loadAffichage(): Promise<AffichageSnapshot | null> {
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as AffichageSnapshot) : null;
}
