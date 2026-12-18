'use client';

import { useEffect, useId, useState } from 'react';
import { clamp } from '../utils/geometry';

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  onCommit: (value: number) => void;
}

// Valeur validée à la sortie du champ ou sur Entrée : on peut taper « 405 » sans être bloqué à « 4 ».
export function NumberField({ label, value, min, max, onCommit }: Props) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);

  const commit = () => {
    const n = Number(draft);
    if (Number.isNaN(n)) return setDraft(String(value));
    onCommit(clamp(Math.round(n), min, max));
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[11px] font-semibold">{label}</label>
      <input
        id={id}
        inputMode="numeric"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        className="h-[42px] w-full rounded-xl bg-[#f3f3f3] px-4 text-sm font-medium"
      />
    </div>
  );
}
