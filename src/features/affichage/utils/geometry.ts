interface Rect { x: number; y: number; width: number; height: number }

/** Découpe « cover » : remplit la boîte sans déformer l'image. */
export function coverCrop(imgW: number, imgH: number, boxW: number, boxH: number): Rect {
  const boxRatio = boxW / boxH;
  if (imgW / imgH > boxRatio) {
    const w = imgH * boxRatio;
    return { x: (imgW - w) / 2, y: 0, width: w, height: imgH };
  }
  const h = imgW / boxRatio;
  return { x: 0, y: (imgH - h) / 2, width: imgW, height: h };
}

function closest(points: number[], targets: number[], threshold: number): number {
  let best = 0;
  let bestAbs = threshold + 1;
  for (const p of points) {
    for (const t of targets) {
      const d = t - p;
      if (Math.abs(d) < bestAbs) {
        bestAbs = Math.abs(d);
        best = d;
      }
    }
  }
  return bestAbs <= threshold ? best : 0;
}

/** Décalage à appliquer pour aimanter bords et centre d'un élément à ceux de la scène. */
export function snapDelta(rect: Rect, stageW: number, stageH: number, threshold = 6) {
  return {
    dx: closest([rect.x, rect.x + rect.width / 2, rect.x + rect.width], [0, stageW / 2, stageW], threshold),
    dy: closest([rect.y, rect.y + rect.height / 2, rect.y + rect.height], [0, stageH / 2, stageH], threshold),
  };
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
