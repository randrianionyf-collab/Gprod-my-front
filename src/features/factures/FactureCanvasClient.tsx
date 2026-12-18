"use client";

import dynamic from "next/dynamic";

const FactureCanvasClient = dynamic(() => import("./FactureCanvas"), {
  ssr: false,
  loading: () => (
    <p className="text-sm text-zinc-500">Préparation de la facture…</p>
  ),
});

export default FactureCanvasClient;