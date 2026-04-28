export default function Border() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="border">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
            <line id="Line" stroke="var(--stroke-0, #D9D9D9)" x2="1076" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}