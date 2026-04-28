import svgPaths from "./svg-fzs1nvftjf";

export default function Select() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[4px] size-full" data-name="Select">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#202020] text-[16px] whitespace-nowrap">コミュニティ利用中…</p>
      <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
        <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
            <path d={svgPaths.p27490680} fill="var(--fill-0, #646464)" id="chevron-down" />
          </svg>
        </div>
      </div>
    </div>
  );
}