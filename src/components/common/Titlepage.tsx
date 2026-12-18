interface Titlename {
  title : string;
}


export default function Titlepage({title} : Titlename ){
  return (
    <div className="mt-[18px] flex items-end justify-between">
      <div>
        <h1 className="text-[44px] font-semibold tracking-[-1.5px]">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 text-[13px] text-[#5f5f5f]">

        <button className="rounded-full bg-white px-[22px] py-3 text-sm font-medium text-[#1c1c1c]">
          
        </button>
      </div>
    </div>
  );
}