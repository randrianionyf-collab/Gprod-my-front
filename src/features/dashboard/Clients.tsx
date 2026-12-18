interface ClientsProps {
  actifs: number;
  nouveaux: number;
}

export function Clients(props: ClientsProps) {
  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A]" />
          <h3 className="font-medium text-[15px] text-[#1A1A1A]">Clients</h3>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <span className="text-[34px] font-semibold text-[#1A1A1A] leading-none">
            {props.actifs}
          </span>
          <span className="text-xs text-gray-400 ml-1.5">actifs</span>
        </div>

      </div>
    </div>
  );
}