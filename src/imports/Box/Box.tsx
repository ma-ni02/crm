import svgPaths from "./svg-nikcgo0ina";

function Title() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="title">
      <p className="flex-[1_0_0] font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] min-w-px not-italic relative text-[#646464] text-[16px]">利用状況・アカウント情報</p>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="list">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">利用中</p>
      </div>
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">サービス販売購入者</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="item">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none min-w-full not-italic relative shrink-0 text-[#202020] text-[14px] w-[min-content]">利用状況</p>
      <List1 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="list">
      <Item />
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="content">
      <div className="bg-[#e6f6eb] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#218358] text-[10px] whitespace-nowrap">正常</p>
      </div>
      <div className="bg-white content-stretch flex gap-[4px] items-center justify-center px-[12px] py-[8px] relative rounded-[4px] shrink-0" data-name="Button">
        <div aria-hidden="true" className="absolute border border-[#8d8d8d] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="arrow-right-from-bracket">
          <div className="-translate-y-1/2 absolute aspect-[15.962499618530273/14] left-0 right-0 top-1/2" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14">
              <path d={svgPaths.p27bd3700} fill="var(--fill-0, #202020)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] text-center whitespace-nowrap">退会処理</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="item">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] w-full">アカウント情報</p>
      <Content1 />
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="list">
      <Item1 />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#f9f9f9] relative rounded-[16px] shrink-0 w-full" data-name="Content">
      <div className="overflow-x-auto overflow-y-clip size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
          <List />
          <div className="h-0 relative shrink-0 w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                <line id="Line" stroke="var(--stroke-0, #D9D9D9)" x2="1076" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
          <List2 />
        </div>
      </div>
    </div>
  );
}

export default function Box() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full" data-name="box">
      <Title />
      <Content />
    </div>
  );
}