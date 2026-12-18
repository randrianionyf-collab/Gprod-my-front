'use client';

import dynamic from 'next/dynamic';

// Konva a besoin du navigateur (canvas) : on désactive le rendu côté serveur.
const AffichageEditor = dynamic(() => import('./AffichageEditor').then((m) => m.AffichageEditor), {
  ssr: false,
  loading: () => <p className="p-8 text-sm">Chargement de l&apos;éditeur…</p>,
});

export function AffichageEditorClient() {
  return <AffichageEditor />;
}
