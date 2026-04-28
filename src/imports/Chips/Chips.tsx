export default function Chips() {
  return (
    <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] size-full" data-name="Chips">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
    </div>
  );
}