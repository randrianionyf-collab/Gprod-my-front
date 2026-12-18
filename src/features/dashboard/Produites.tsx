interface ProduitsProps {
  enStock: number;
  stockFaible: number;
}

export function Produits(props: ProduitsProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
          <h3 className="font-medium text-[15px] text-[#1A1A1A]">Produits</h3>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
            {props.enStock}
          </span>
    
        </div>
      </div>
    </div>
  );
}