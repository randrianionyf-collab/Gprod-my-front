
interface ChiffreAffairesProps {
  total: string;
  croissance: string;
  payees: string;
  enAttente: string;
  impayees: string;
  categories: { nom: string; pourcentage: number; couleur: string }[];
}

export function ChiffreAffaire(props: ChiffreAffairesProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
            <h3 className="font-medium text-[15px] text-[#1A1A1A]">
              Répartition de l'activité
            </h3>
          </div>
          <span className="text-xs font-bold tracking-widest text-gray-400">
            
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
        <p className="text-xs text-gray-400 mt-1.5"></p>
      </div>

      {/* Graphique à bulles chevauchantes */}
      <div className="relative h-[220px] w-full my-4 flex items-center justify-center">
        <div className="absolute left-2 top-3 w-[148px] h-[148px] rounded-full bg-[#B4A9F8]/90 flex flex-col items-center justify-center text-[#1A1A1A] z-10 shadow-sm transition-transform hover:scale-105">
          <span className="text-xl font-semibold">{props.payees}</span>
          <span className="text-[11px] text-[#1A1A1A]/75"></span>
        </div>

        <div className="absolute right-2 top-6 w-[124px] h-[124px] rounded-full bg-[#1C1C1E] flex flex-col items-center justify-center text-white z-20 shadow-md transition-transform hover:scale-105">
          <span className="text-lg font-semibold">{props.enAttente}</span>
          <span className="text-[11px] text-gray-300"></span>
        </div>

        <div className="absolute bottom-1 left-[34%] w-[96px] h-[96px] rounded-full bg-[#D7E866] flex flex-col items-center justify-center text-[#1A1A1A] z-30 shadow-sm transition-transform hover:scale-105">
          <span className="text-base font-semibold">{props.impayees}</span>
          <span className="text-[10px] text-[#1A1A1A]/80"></span>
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