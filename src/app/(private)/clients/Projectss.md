Voici la version mise à jour sans aucune icône (lucide-react n'est plus nécessaire), conservant les 6 fonctions dans un seul fichier avec le dernier composant exporté par défaut.
"use client";

import React, { useState } from "react";

interface ChiffreAffairesProps {
  total: string;
  croissance: string;
  payees: string;
  enAttente: string;
  impayees: string;
  categories: { nom: string; pourcentage: number; couleur: string }[];
}

interface ProduitsProps {
  enStock: number;
  stockFaible: number;
}

interface ClientsProps {
  actifs: number;
  nouveaux: number;
}

interface TauxPaiementProps {
  taux: number;
  croissance: string;
}

interface AnalyseFacturesProps {
  emises: number;
  tauxPayees: number;
  donneesMensuelles: {
    mois: string;
    val1: number;
    val2: number;
    actif?: boolean;
  }[];
}

function ChiffreAffaire(props: ChiffreAffairesProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
            <h3 className="font-medium text-[15px] text-[#1A1A1A]">
              Chiffre d&apos;affaires
            </h3>
          </div>
          <span className="text-xs font-bold tracking-widest text-gray-400">
            •••
          </span>
        </div>

        <div className="flex items-start gap-2">
          <span className="text-[36px] font-semibold tracking-tight text-[#1A1A1A] leading-none">
            {props.total}
          </span>
          <span className="bg-[#D7E866] text-[#1A1A1A] text-[11px] font-semibold px-2 py-0.5 rounded-full">
            {props.croissance}
          </span>
        </div>
        <p className="text-xs text-gray-400 mt-1.5">Ar facturés ce mois</p>
      </div>

      {/* Graphique à bulles chevauchantes */}
      <div className="relative h-[220px] w-full my-4 flex items-center justify-center">
        <div className="absolute left-2 top-3 w-[148px] h-[148px] rounded-full bg-[#B4A9F8]/90 flex flex-col items-center justify-center text-[#1A1A1A] z-10 shadow-sm transition-transform hover:scale-105">
          <span className="text-xl font-semibold">{props.payees}</span>
          <span className="text-[11px] text-[#1A1A1A]/75">Ar payées</span>
        </div>

        <div className="absolute right-2 top-6 w-[124px] h-[124px] rounded-full bg-[#1C1C1E] flex flex-col items-center justify-center text-white z-20 shadow-md transition-transform hover:scale-105">
          <span className="text-lg font-semibold">{props.enAttente}</span>
          <span className="text-[11px] text-gray-300">Ar en attente</span>
        </div>

        <div className="absolute bottom-1 left-[34%] w-[96px] h-[96px] rounded-full bg-[#D7E866] flex flex-col items-center justify-center text-[#1A1A1A] z-30 shadow-sm transition-transform hover:scale-105">
          <span className="text-base font-semibold">{props.impayees}</span>
          <span className="text-[10px] text-[#1A1A1A]/80">Ar impayées</span>
        </div>
      </div>

      {/* Barres de progression par catégorie */}
      <div className="space-y-4 mt-2">
        {props.categories.map((cat) => (
          <div key={cat.nom}>
            <div className="flex items-baseline justify-between mb-1.5">
              <div className="flex items-baseline">
                <span className="text-lg font-medium text-[#1A1A1A]">
                  {cat.pourcentage}
                </span>
                <span className="text-[11px] text-gray-500 ml-0.5">%</span>
              </div>
              <span className="text-xs text-gray-500">{cat.nom}</span>
            </div>
            <div className="w-full h-2 bg-[#ECECEF] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${cat.pourcentage}%`,
                  backgroundColor: cat.couleur,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Produits(props: ProduitsProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
          <h3 className="font-medium text-[15px] text-[#1A1A1A]">Produits</h3>
        </div>
        <span className="text-xs font-bold tracking-widest text-gray-400">
          •••
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
            {props.enStock}
          </span>
          <span className="text-xs text-gray-400 ml-1.5">en stock</span>
        </div>

        <div className="text-right">
          <p className="text-[11px] text-gray-400">Stock faible</p>
          <p className="text-xs font-semibold text-[#1A1A1A]">
            {props.stockFaible} articles
          </p>
        </div>
      </div>
    </div>
  );
}

function Clients(props: ClientsProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
          <h3 className="font-medium text-[15px] text-[#1A1A1A]">Clients</h3>
        </div>
        <span className="text-xs font-bold tracking-widest text-gray-400">
          •••
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
            {props.actifs}
          </span>
          <span className="text-xs text-gray-400 ml-1.5">actifs</span>
        </div>

        <div className="text-right">
          <p className="text-[11px] text-gray-400">Nouveaux</p>
          <p className="text-xs font-semibold text-[#1A1A1A]">
            +{props.nouveaux} ce mois
          </p>
        </div>
      </div>
    </div>
  );
}

function TauxPaiement(props: TauxPaiementProps) {
  const totalDots = 50;
  const activeDots = Math.round((props.taux / 100) * totalDots);

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
            <h3 className="font-medium text-[15px] text-[#1A1A1A]">
              Taux de paiement
            </h3>
          </div>
          <span className="text-xs font-bold tracking-widest text-gray-400">
            •••
          </span>
        </div>

        <div className="flex items-start gap-2 mb-5">
          <div className="flex items-baseline">
            <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
              {props.taux}
            </span>
            <span className="text-sm font-medium text-[#1A1A1A] ml-0.5">%</span>
          </div>
          <span className="bg-[#D7E866] text-[#1A1A1A] text-[11px] font-semibold px-2 py-0.5 rounded-full">
            {props.croissance}
          </span>
        </div>
      </div>

      {/* Matrice de points (5 lignes x 10 colonnes) */}
      <div className="grid grid-cols-10 gap-y-2.5 gap-x-2 pt-1">
        {Array.from({ length: totalDots }).map((_, idx) => {
          const isFilled = idx < activeDots;
          return (
            <span
              key={idx}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                isFilled ? "bg-[#B4A9F8]" : "bg-[#E8E8EC]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function AnalyseFactures(props: AnalyseFacturesProps) {
  const [periode, setPeriode] = useState<"Mensuel" | "Annuel">("Mensuel");

  return (
    <div className="bg-[#1C1C1E] rounded-[24px] p-6 text-white flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D7E866]" />
            <h3 className="font-medium text-[15px] text-white">
              Analyse des factures
            </h3>
          </div>

          <button
            onClick={() =>
              setPeriode(periode === "Mensuel" ? "Annuel" : "Mensuel")
            }
            className="bg-[#2C2C2E] hover:bg-[#3A3A3C] text-gray-300 text-xs px-3.5 py-1.5 rounded-full transition"
          >
            {periode}
          </button>
        </div>

        {/* Indicateurs clés avec bordure verticale */}
        <div className="flex items-center gap-10 mb-6">
          <div className="border-l-[3px] border-[#D7E866] pl-3">
            <p className="text-2xl font-semibold leading-none">{props.emises}</p>
            <p className="text-[11px] text-gray-400 mt-1">Factures émises</p>
          </div>

          <div className="border-l-[3px] border-[#B4A9F8] pl-3">
            <p className="text-2xl font-semibold leading-none">
              {props.tauxPayees}%
            </p>
            <p className="text-[11px] text-gray-400 mt-1">Factures payées</p>
          </div>
        </div>
      </div>

      {/* Histogramme à doubles barres arrondies */}
      <div className="grid grid-cols-7 gap-3 items-end h-[145px] pt-4">
        {props.donneesMensuelles.map((item) => (
          <div
            key={item.mois}
            className="flex flex-col items-center h-full justify-end group"
          >
            <div className="flex items-end gap-1.5 h-[115px] w-full justify-center">
              <div
                style={{ height: `${item.val1}%` }}
                className={`w-3 rounded-full transition-all duration-300 ${
                  item.actif
                    ? "bg-[#D7E866]"
                    : "bg-[#656F2D] group-hover:bg-[#8A973D]"
                }`}
              />
              <div
                style={{ height: `${item.val2}%` }}
                className={`w-3 rounded-full transition-all duration-300 ${
                  item.actif
                    ? "bg-[#B4A9F8]"
                    : "bg-[#524C7A] group-hover:bg-[#736BA8]"
                }`}
              />
            </div>
            <span
              className={`text-[11px] mt-2.5 ${
                item.actif ? "text-white font-semibold" : "text-gray-400"
              }`}
            >
              {item.mois}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { label: "Dashboard" },
    { label: "Produits" },
    { label: "Catégories" },
    { label: "Clients" },
    { label: "Fournisseurs" },
    { label: "Factures", badge: 3 },
    { label: "Utilisateurs" },
  ];

  const caData: ChiffreAffairesProps = {
    total: "4,3M",
    croissance: "+5%",
    payees: "2,6M",
    enAttente: "1,2M",
    impayees: "500k",
    categories: [
      { nom: "Boissons", pourcentage: 45, couleur: "#B4A9F8" },
      { nom: "Épicerie", pourcentage: 30, couleur: "#1C1C1E" },
      { nom: "Hygiène", pourcentage: 25, couleur: "#D7E866" },
    ],
  };

  const facturesData: AnalyseFacturesProps = {
    emises: 42,
    tauxPayees: 85,
    donneesMensuelles: [
      { mois: "Juin", val1: 58, val2: 28 },
      { mois: "Juil", val1: 72, val2: 32 },
      { mois: "Août", val1: 42, val2: 52 },
      { mois: "Sept", val1: 95, val2: 58, actif: true },
      { mois: "Oct", val1: 42, val2: 24 },
      { mois: "Nov", val1: 54, val2: 28 },
      { mois: "Déc", val1: 54, val2: 38 },
    ],
  };

  return (
    <div className="min-h-screen bg-[#D7E866] p-3 md:p-6 flex items-center justify-center font-sans">
      <div className="w-full max-w-[1400px] bg-[#18181A] rounded-[32px] p-2.5 flex flex-col lg:flex-row shadow-2xl overflow-hidden">
        {/* Barre latérale sombre */}
        <aside className="w-full lg:w-[240px] flex flex-col justify-between p-4 text-white shrink-0">
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2.5 px-2 mb-8 mt-1">
              <div className="w-6 h-6 rounded-md bg-[#D7E866]" />
              <span className="text-xl font-bold tracking-tight">GProd</span>
            </div>

            {/* Menu de navigation */}
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveNav(item.label)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? "bg-white text-[#18181A] shadow-sm"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="w-5 h-5 rounded-full bg-[#D7E866] text-[#18181A] text-[11px] font-bold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Carte Promo / Espace Gestion */}
          <div className="bg-[#D7E866] rounded-[22px] p-4 text-[#18181A] mt-8">
            <h4 className="font-bold text-base mb-1">Espace Gestion</h4>
            <p className="text-xs text-[#18181A]/80 leading-relaxed mb-4">
              Suivez vos stocks, factures et clients en temps réel.
            </p>
            <button
              onClick={() => setActiveNav("Factures")}
              className="w-full bg-[#18181A] hover:bg-[#2B2B2E] text-white text-xs font-medium py-2.5 rounded-full transition"
            >
              Voir les factures
            </button>
          </div>
        </aside>

        {/* Contenu principal clair */}
        <main className="flex-1 bg-[#F3F3F5] rounded-[26px] p-5 md:p-8 flex flex-col justify-between">
          {/* En-tête utilisateur & actions */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#18181A] text-white text-xs font-semibold flex items-center justify-center">
                RN
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181A]">
                  Rakotondrazaka Nameno
                </p>
                <p className="text-xs text-gray-400">user@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
                className="flex-1 md:w-64 bg-white text-sm text-[#18181A] placeholder-gray-400 px-4 py-2.5 rounded-full border border-transparent focus:border-gray-200 focus:outline-none"
              />

              <button className="bg-[#18181A] hover:bg-[#2B2B2E] text-white text-xs font-medium px-5 py-2.5 rounded-full transition shrink-0">
                Se déconnecter
              </button>
            </div>
          </header>

          {/* Titre de page & Filtre date */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-[34px] font-semibold text-[#18181A] tracking-tight">
                Vue d&apos;ensemble
              </h1>
              <p className="text-xs text-gray-400 mt-1">
                Bonjour Rakotondrazaka Nameno, pilotez votre activité
                aujourd&apos;hui.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">08 décembre 2026</span>
              <button className="bg-white hover:bg-gray-50 text-[#18181A] text-xs font-medium px-4 py-2 rounded-full shadow-2xs transition">
                Aujourd&apos;hui
              </button>
            </div>
          </div>

          {/* Grille Bento asymétrique */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4">
              <ChiffreAffaire {...caData} />
            </div>

            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-5">
                  <Produits enStock={128} stockFaible={9} />
                  <Clients actifs={64} nouveaux={6} />
                </div>

                <TauxPaiement taux={78} croissance="+10%" />
              </div>

              <AnalyseFactures {...facturesData} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

