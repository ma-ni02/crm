import svgPaths from "./svg-o6ixz9q83m";

function List() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="list">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">公式</p>
      </div>
    </div>
  );
}

function IconClose() {
  return (
    <div className="bg-[#bbb] content-stretch flex flex-col items-center justify-center relative rounded-[50px] shrink-0 size-[24px]" data-name="IconClose">
      <div className="relative rounded-[50px] shrink-0 size-[16px]" data-name="eye-slash-solid 2">
        <div className="-translate-x-1/2 absolute aspect-[13.5078125/7.5078125] bottom-[25.68%] left-1/2 top-[25.68%]" data-name="chevron-down">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 7.78138">
            <path d={svgPaths.p682c000} fill="var(--fill-0, white)" id="chevron-down" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ChipsList() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <List />
      <IconClose />
    </div>
  );
}

function Slot() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList />
    </div>
  );
}

export default function TableTableCell() {
  return (
    <div className="content-stretch flex items-center px-[20px] py-[16px] relative size-full" data-name="Table/TableCell">
      <Slot />
    </div>
  );
}