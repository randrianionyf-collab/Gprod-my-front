interface Titlename {
  firstName: string;
  lastName: string;
}

const dateDuJour = new Date().toLocaleDateString("fr-FR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export default function TitleDashboard({firstName, lastName} : Titlename ){
  return (
    <div className="flex items-end justify-between">
      <div>
        <h1 className="text-[44px] font-semibold tracking-[-1.5px]">
          Vue d'ensemble
        </h1>
        <p className="mt-1 text-[13px] text-[#5f5f5f]">
          Bonjour {lastName} {firstName}, pilotez votre activité aujourd'hui.
        </p>
      </div>

      <div className="flex items-center gap-3 text-[13px] text-[#5f5f5f]">
        <span>{dateDuJour}</span>

        <button className="rounded-full bg-white px-[22px] py-3 text-sm font-medium text-[#1c1c1c]">
          Aujourd'hui
        </button>
      </div>
    </div>
  );
}