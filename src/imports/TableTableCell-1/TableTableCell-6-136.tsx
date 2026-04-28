import svgPaths from "./svg-2lqzaslvhu";

export default function TableTableCell() {
  return (
    <div className="content-stretch flex items-center px-[20px] py-[16px] relative size-full" data-name="Table/TableCell">
      <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="memo">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[200px]" data-name="content">
            <div className="flex flex-[1_0_0] flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] min-w-px not-italic overflow-hidden relative text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
              <p className="leading-none overflow-hidden text-ellipsis">次回ミーティング予定あり</p>
            </div>
          </div>
          <div className="content-stretch flex items-start p-[4px] relative shrink-0" data-name="IconButton">
            <div className="relative shrink-0 size-[16px]" data-name="pen">
              <div className="absolute inset-[0.24%_0.21%_-0.14%_-0.07%]" data-name="pen">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.977 15.9839">
                  <path d={svgPaths.p2789ea00} fill="var(--fill-0, #202020)" id="pen" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}