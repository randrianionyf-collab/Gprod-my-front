interface TauxPaiementProps {
  taux: number;
  croissance: string;
}

export function TauxPaiement(props: TauxPaiementProps) {
  const totalDots = 50;
  const activeDots = Math.round((props.taux / 100) * totalDots);

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
            <h3 className="font-medium text-[15px] text-[#1A1A1A]">
              Compte d'utilisateur
            </h3>
          </div>
        </div>

        <div className="flex items-start gap-2 mb-5">
          <div className="flex items-baseline">
            <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
              {props.taux}
            </span>
          </div>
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