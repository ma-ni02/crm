import svgPaths from "./svg-u2ulrgw2nb";

export default function Toast() {
  return (
    <div className="bg-[#00be71] content-stretch flex gap-[8px] items-center overflow-clip p-[12px] relative rounded-[8px] shadow-[0px_2px_8px_1px_rgba(0,0,0,0.15)] size-full" data-name="Toast">
      <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative" data-name="ToastContent">
        <div className="relative shrink-0 size-[20px]" data-name="circle-check">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p32023b80} fill="var(--fill-0, white)" id="circle-check" />
          </svg>
        </div>
        <div className="flex-[1_0_0] min-w-px relative" data-name="Body">
          <div className="content-stretch flex flex-col items-start px-[4px] relative size-full">
            <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] min-h-[32px] not-italic relative shrink-0 text-[16px] text-white w-full">
              <p className="leading-[1.6]">まいこ（川上麻衣子）の退会処理が完了しました</p>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="close">
        <div className="-translate-y-1/2 absolute aspect-[12/12] left-[12.5%] right-[12.5%] top-1/2" data-name="xmark">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1b7bae00} fill="var(--fill-0, white)" id="xmark" />
          </svg>
        </div>
      </div>
    </div>
  );
}