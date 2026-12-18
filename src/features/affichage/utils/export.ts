import type Konva from 'konva';
import type { AffichageSnapshot } from '../types';

function download(href: string, filename: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  a.click();
}

/** Exporte la scène à sa taille réelle (et non à la taille réduite de l'écran). */
export function exportImage(stage: Konva.Stage, realWidth: number, type: 'png' | 'jpg') {
  const ui = stage.findOne('.ui'); // calque du Transformer : on le masque le temps de l'export
  ui?.hide();
  const url = stage.toDataURL({
    mimeType: type === 'png' ? 'image/png' : 'image/jpeg',
    quality: 0.95,
    pixelRatio: realWidth / stage.width(),
  });
  ui?.show();
  download(url, `affichage.${type}`);
}

export function exportJson(snapshot: AffichageSnapshot) {
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  download(url, 'affichage.json');
  URL.revokeObjectURL(url);
}
