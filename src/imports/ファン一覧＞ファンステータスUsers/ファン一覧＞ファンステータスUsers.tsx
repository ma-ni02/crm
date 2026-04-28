import svgPaths from "./svg-oebuxi5nyr";
import imgImage13 from "./31036443ec8be2e69202bdfeac7ae0e9b014377e.png";
import imgAvatar from "./df64d2b4ffd428fff51ab805342df8c90a791cc5.png";
import { imgGroup } from "./svg-w8m1k";

function Group() {
  return (
    <div className="absolute inset-[0_0_0.02%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[280px_65.969px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98.0018 23.0855">
        <g id="Group">
          <path d={svgPaths.p2e2f1e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p32150900} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2f8de700} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p2c66e420} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p30098640} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p5150c00} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p2b525600} fill="url(#paint0_linear_1_2881)" id="Vector_7" />
          <path d={svgPaths.p36e2e700} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p7e8fc80} fill="url(#paint1_linear_1_2881)" id="Vector_9" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2881" x1="3.44241" x2="10.5308" y1="20.5312" y2="16.3698">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_2881" x1="13.5859" x2="20.4539" y1="7.92889" y2="3.89706">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function LogoContainer() {
  return (
    <div className="content-stretch flex items-center overflow-clip p-[10px] relative shrink-0" data-name="LogoContainer">
      <div className="h-[23.089px] relative shrink-0 w-[98px]" data-name="FANTS_logo_white">
        <Group />
      </div>
    </div>
  );
}

function TitleContainer() {
  return (
    <div className="content-stretch flex items-start overflow-clip p-[10px] relative shrink-0" data-name="TitleContainer">
      <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        管理画面
      </p>
    </div>
  );
}

function HeaderLogo() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="headerLogo">
      <LogoContainer />
      <TitleContainer />
    </div>
  );
}

function News() {
  return (
    <div className="content-stretch flex gap-[10px] items-center p-[8px] relative shrink-0" data-name="news">
      <div className="relative shrink-0 size-[24px]" data-name="bell">
        <div className="-translate-y-1/2 absolute aspect-[13.993749618530273/16] left-px right-[1.01px] top-1/2" data-name="bell">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.9937 25.1469">
            <path d={svgPaths.p1afb7d80} fill="var(--fill-0, white)" id="bell" />
          </svg>
        </div>
      </div>
      <div className="absolute right-[5px] size-[8px] top-[5px]">
        <div className="absolute inset-[-37.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" fill="var(--fill-0, #B00020)" id="Ellipse 5" r="5.5" stroke="var(--stroke-0, #151515)" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function CommunityName() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="communityName">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">愛されサロン作りを学ぶセラピスト専門学校</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="bg-[#8d8d8d] content-stretch flex flex-col items-start relative shrink-0 w-[110px]" data-name="logo">
      <div aria-hidden="true" className="absolute border border-[#fcfcfc] border-solid inset-[-1px] pointer-events-none" />
      <div className="aspect-[3200/1200] relative shrink-0 w-full" data-name="image 13">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage13} />
      </div>
    </div>
  );
}

function Account() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="account">
      <News />
      <CommunityName />
      <Logo />
    </div>
  );
}

function CrearirAdminHeader() {
  return (
    <div className="bg-[#151515] h-[80px] relative shrink-0 w-full" data-name="CrearirAdminHeader">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[32px] py-[10px] relative size-full">
          <HeaderLogo />
          <Account />
        </div>
      </div>
    </div>
  );
}

function SubMenuItem() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="SubMenuItem">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center py-[8px] relative size-full">
          <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">ファンステータス</p>
        </div>
      </div>
    </div>
  );
}

function SubMenuItem1() {
  return (
    <div className="bg-[#646464] flex-[1_0_0] h-full min-w-px relative" data-name="SubMenuItem">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center py-[8px] relative size-full">
          <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">グループ</p>
        </div>
      </div>
    </div>
  );
}

function SubMenuItem2() {
  return (
    <div className="bg-[#646464] flex-[1_0_0] h-full min-w-px relative" data-name="SubMenuItem">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center py-[8px] relative size-full">
          <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">プロフィール項目</p>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0">
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chart-line">
          <div className="absolute inset-[15%_10%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 14">
              <path d={svgPaths.p1fdaa780} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">ダッシュボード</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="bullseye">
          <div className="absolute inset-[6.94%_6.94%_9.98%_10%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6119 16.6142">
              <path d={svgPaths.p32ec180} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">グロース</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="bookOpen">
          <div className="-translate-y-1/2 absolute aspect-[18/14] left-0 right-0 top-1/2" data-name="book-open">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 15.5556">
              <path d={svgPaths.p1384f800} fill="var(--fill-0, white)" id="book-open" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">コンテンツ設定</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[#838383] content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="relative shrink-0 size-[20px]" data-name="user">
          <div className="-translate-x-1/2 absolute aspect-[14/16] bottom-0 left-1/2 top-0" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 20">
              <path d={svgPaths.p24e23400} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W7',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">ファン一覧</p>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
              <path d={svgPaths.p27490680} fill="var(--fill-0, white)" id="chevron-down" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-[#838383] h-[40px] relative shrink-0 w-full" data-name="subSideMenuItem">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[16px] relative size-full">
            <SubMenuItem />
          </div>
        </div>
      </div>
      <div className="bg-[#646464] h-[40px] relative shrink-0 w-full" data-name="subSideMenuItem">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[16px] relative size-full">
            <SubMenuItem1 />
          </div>
        </div>
      </div>
      <div className="bg-[#646464] h-[40px] relative shrink-0 w-full" data-name="subSideMenuItem">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[16px] relative size-full">
            <SubMenuItem2 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="relative shrink-0 size-[20px]" data-name="palette">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p335e200} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">アプリデザイン</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="yen">
          <div className="absolute inset-[14.99%_22.49%_15%_22.5%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.001 14.0017">
              <path d={svgPaths.p39388e00} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">決済</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="cart-shopping">
          <div className="absolute inset-[6.25%_0.85%_6.25%_0]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.8304 17.5">
              <path d={svgPaths.pe1b5580} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">ショップ</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Video">
          <div className="absolute inset-[18.75%_0_14.58%_0]" data-name="video">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 13.3333">
              <path d={svgPaths.p325dc500} fill="var(--fill-0, white)" id="video" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">ライブ配信</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="relative shrink-0 size-[20px]" data-name="school">
          <div className="-translate-y-1/2 absolute aspect-[16/12.801249504089355] left-[0.02%] right-[-0.02%] top-1/2" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16.0016">
              <path d={svgPaths.p29f81680} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">講座</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="shop">
          <div className="absolute inset-[7.69%_6.25%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4993 16.925">
              <path d={svgPaths.p2dbc0d00} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">サービス販売</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] h-[40px] items-center overflow-clip p-[8px] relative shrink-0 w-[224px]" data-name="sideMenuItem">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="setting">
          <div className="-translate-y-1/2 absolute aspect-[15.3203125/16] left-0 right-[0.68px] top-1/2" data-name="gear">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.3203 20.1775">
              <path d={svgPaths.p23c48900} fill="var(--fill-0, white)" id="gear" />
            </svg>
          </div>
        </div>
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">基本情報</p>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
          <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
              <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip px-[8px] py-[4px] relative shrink-0" data-name="Icon">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="envelope">
        <div className="absolute inset-[12.5%_0]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 15">
            <path d={svgPaths.p16320f80} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BackToLink() {
  return (
    <div className="relative shrink-0 w-full" data-name="BackToLink">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center pl-[24px] pr-[8px] relative size-full">
          <Icon />
          <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">お問い合わせ</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
            <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
                <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip px-[8px] py-[4px] relative shrink-0" data-name="Icon">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="arrow-right-from-bracket">
        <div className="absolute inset-[6.25%_0.23%_6.25%_0]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9531 17.5">
            <path d={svgPaths.p3f1fa000} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BackToLink1() {
  return (
    <div className="relative shrink-0 w-full" data-name="BackToLink">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center pl-[24px] pr-[8px] relative size-full">
          <Icon1 />
          <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[14px] text-white">ログアウト</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
            <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
                <path d={svgPaths.p35bc4b80} fill="var(--fill-0, white)" id="chevron-right" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col h-[120px] items-center justify-between overflow-clip relative shrink-0">
      <div className="content-stretch flex flex-col items-center justify-end overflow-clip py-[16px] relative shrink-0 w-[224px]" data-name="BackToLinkItem">
        <BackToLink />
      </div>
      <div className="content-stretch flex flex-col items-center justify-end overflow-clip py-[16px] relative shrink-0 w-[224px]" data-name="BackToLinkItem">
        <BackToLink1 />
      </div>
    </div>
  );
}

function SideMenu() {
  return (
    <div className="bg-[#646464] content-stretch flex flex-col h-[1291px] items-start justify-between overflow-clip p-[8px] relative shrink-0 w-[240px]" data-name="sideMenu">
      <Frame />
      <Frame1 />
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[48px] relative rounded-[4px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[12px] relative size-full">
          <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#9b9b9b] text-[16px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            ID、表示名、氏名、メールアドレスで検索
          </p>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="magnifying-glass">
            <div className="relative shrink-0 size-[16px]" data-name="magnifying-glass">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.p269e7a70} fill="var(--fill-0, #8D8D8D)" id="magnifying-glass" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-white content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[4px] shrink-0" data-name="Select">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] whitespace-nowrap">利用状況</p>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
              <path d={svgPaths.p27490680} fill="var(--fill-0, #646464)" id="chevron-down" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[4px] shrink-0" data-name="Select">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] whitespace-nowrap">役割</p>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
              <path d={svgPaths.p27490680} fill="var(--fill-0, #646464)" id="chevron-down" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[4px] shrink-0" data-name="Select">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] whitespace-nowrap">入会日</p>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
              <path d={svgPaths.p27490680} fill="var(--fill-0, #646464)" id="chevron-down" />
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[4px] shrink-0" data-name="Select">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#8d8d8d] text-[16px] whitespace-nowrap">最終ログイン</p>
        <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
          <div className="absolute inset-[32.86%_7.86%_20.21%_7.71%]" data-name="chevron-down">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5078 7.50781">
              <path d={svgPaths.p27490680} fill="var(--fill-0, #646464)" id="chevron-down" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Filter() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Filter">
      <div className="content-stretch flex flex-col h-[48px] items-start relative shrink-0 w-[375px]" data-name="InputSearch/Default">
        <Field />
      </div>
      <Frame2 />
    </div>
  );
}

function TableControls() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip py-[8px] relative shrink-0 w-full" data-name="TableControls">
      <Filter />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="bg-[#f9f9f9] content-stretch flex items-start relative shrink-0" data-name="TableHeader">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">ID</p>
        </div>
        <div className="relative shrink-0 size-[16px]" data-name="arrow-down-1-9">
          <div className="-translate-y-1/2 absolute aspect-[15/14] left-0 right-0 top-1/2" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p2ade1200} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">表示名</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">氏名</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">メールアドレス</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">利用状況</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">役割</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">入会日</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-1-9">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p2ade1200} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">最終ログイン</p>
        </div>
        <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]" data-name="arrow-down-1-9">
          <div className="h-[15px] relative shrink-0 w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p2ade1200} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">スコア</p>
        </div>
        <div className="relative shrink-0 size-[16px]" data-name="arrow-down-a-z">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15px] left-1/2 top-[calc(50%-0.5px)] w-[16px]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
              <path d={svgPaths.p1ade1700} fill="var(--fill-0, #BBBBBB)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[46px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <div className="flex flex-col font-['Hiragino_Sans:W7',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#646464] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">メモ</p>
        </div>
      </div>
    </div>
  );
}

function Slot() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">今川竜也</p>
        </div>
      </div>
    </div>
  );
}

function Slot3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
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
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <IconClose />
    </div>
  );
}

function Slot5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList />
    </div>
  );
}

function Slot6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot1 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot2 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot3 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
          <Slot4 />
        </div>
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot5 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot6 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot7 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot8 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot9 />
      </div>
    </div>
  );
}

function Slot10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">さとし</p>
        </div>
      </div>
    </div>
  );
}

function Slot12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">早田さとし</p>
        </div>
      </div>
    </div>
  );
}

function Slot13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">招待中</p>
      </div>
    </div>
  );
}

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

function IconClose1() {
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

function ChipsList1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <List />
      <IconClose1 />
    </div>
  );
}

function Slot15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList1 />
    </div>
  );
}

function Slot16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/01 10:30</p>
        </div>
      </div>
    </div>
  );
}

function Slot17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/01 10:30</p>
        </div>
      </div>
    </div>
  );
}

function Slot18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">88</p>
        </div>
      </div>
    </div>
  );
}

function Slot19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">フォローアップが必要です</p>
        </div>
      </div>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot10 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot11 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot12 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot13 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot14 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot15 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot16 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot17 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot18 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot19 />
      </div>
    </div>
  );
}

function Slot20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">ゆみこ</p>
        </div>
      </div>
    </div>
  );
}

function Slot22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">加藤由美子</p>
        </div>
      </div>
    </div>
  );
}

function Slot23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose2() {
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

function ChipsList2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose2 />
    </div>
  );
}

function Slot25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList2 />
    </div>
  );
}

function Slot26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/15 09:45</p>
        </div>
      </div>
    </div>
  );
}

function Slot27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/15 09:45</p>
        </div>
      </div>
    </div>
  );
}

function Slot28() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">70</p>
        </div>
      </div>
    </div>
  );
}

function Slot29() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">次回ミーティング予定あり</p>
        </div>
      </div>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot20 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot21 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot22 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot23 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot24 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot25 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot26 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot27 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot28 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot29 />
      </div>
    </div>
  );
}

function Slot30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot31() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">けんじ</p>
        </div>
      </div>
    </div>
  );
}

function Slot32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">増田賢治</p>
        </div>
      </div>
    </div>
  );
}

function Slot33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function LabelList() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="labelList">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">サービス販売購入者</p>
      </div>
    </div>
  );
}

function Slot34() {
  return (
    <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-name="Slot">
      <LabelList />
    </div>
  );
}

function IconClose3() {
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

function ChipsList3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose3 />
    </div>
  );
}

function Slot35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList3 />
    </div>
  );
}

function Slot36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">-</p>
        </div>
      </div>
    </div>
  );
}

function Slot37() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">-</p>
        </div>
      </div>
    </div>
  );
}

function Slot38() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">-</p>
        </div>
      </div>
    </div>
  );
}

function Slot39() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">サービスに不満があった模様</p>
        </div>
      </div>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot30 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot31 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot32 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot33 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot34 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot35 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot36 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot37 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot38 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot39 />
      </div>
    </div>
  );
}

function Slot40() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">みさき</p>
        </div>
      </div>
    </div>
  );
}

function Slot42() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">青木美咲</p>
        </div>
      </div>
    </div>
  );
}

function Slot43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function LabelList1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="labelList">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">招待済み</p>
      </div>
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function Slot44() {
  return (
    <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-name="Slot">
      <LabelList1 />
    </div>
  );
}

function IconClose4() {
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

function ChipsList4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <IconClose4 />
    </div>
  );
}

function Slot45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList4 />
    </div>
  );
}

function Slot46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/01/18 16:50</p>
        </div>
      </div>
    </div>
  );
}

function Slot47() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/01/18 16:50</p>
        </div>
      </div>
    </div>
  );
}

function Slot48() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">92</p>
        </div>
      </div>
    </div>
  );
}

function Slot49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">新機能への関心が高い</p>
        </div>
      </div>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot40 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot41 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot42 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot43 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot44 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot45 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot46 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot47 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot48 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot49 />
      </div>
    </div>
  );
}

function Slot50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">だいすけ</p>
        </div>
      </div>
    </div>
  );
}

function Slot52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">小林大祐</p>
        </div>
      </div>
    </div>
  );
}

function Slot53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function LabelList2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="labelList">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">サービス販売購入者</p>
      </div>
    </div>
  );
}

function Slot54() {
  return (
    <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-name="Slot">
      <LabelList2 />
    </div>
  );
}

function IconClose5() {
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

function ChipsList5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <IconClose5 />
    </div>
  );
}

function Slot55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList5 />
    </div>
  );
}

function Slot56() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/05 11:15</p>
        </div>
      </div>
    </div>
  );
}

function Slot57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/05 11:15</p>
        </div>
      </div>
    </div>
  );
}

function Slot58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">78</p>
        </div>
      </div>
    </div>
  );
}

function Slot59() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">フィードバック待ち</p>
        </div>
      </div>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot50 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot51 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot52 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot53 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot54 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot55 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot56 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot57 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot58 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot59 />
      </div>
    </div>
  );
}

function Slot60() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot61() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">あやか</p>
        </div>
      </div>
    </div>
  );
}

function Slot62() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">田中綾香</p>
        </div>
      </div>
    </div>
  );
}

function Slot63() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot64() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose6() {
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

function ChipsList6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <IconClose6 />
    </div>
  );
}

function Slot65() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList6 />
    </div>
  );
}

function Slot66() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/10 13:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot67() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/10 13:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot68() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">85</p>
        </div>
      </div>
    </div>
  );
}

function Slot69() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">特典利用中</p>
        </div>
      </div>
    </div>
  );
}

function TableRow6() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot60 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot61 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot62 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot63 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot64 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot65 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot66 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot67 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot68 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot69 />
      </div>
    </div>
  );
}

function Slot70() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たかし</p>
        </div>
      </div>
    </div>
  );
}

function Slot72() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">須田たかし</p>
        </div>
      </div>
    </div>
  );
}

function Slot73() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose7() {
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

function ChipsList7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">管理者</p>
      </div>
      <IconClose7 />
    </div>
  );
}

function Slot75() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList7 />
    </div>
  );
}

function Slot76() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/22 09:00</p>
        </div>
      </div>
    </div>
  );
}

function Slot77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/22 09:00</p>
        </div>
      </div>
    </div>
  );
}

function Slot78() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">60</p>
        </div>
      </div>
    </div>
  );
}

function Slot79() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">問い合わせ対応中</p>
        </div>
      </div>
    </div>
  );
}

function TableRow7() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot70 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot71 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot72 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot73 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot74 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot75 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot76 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot77 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot78 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot79 />
      </div>
    </div>
  );
}

function Slot80() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot81() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">えみ</p>
        </div>
      </div>
    </div>
  );
}

function Slot82() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">野原恵美香</p>
        </div>
      </div>
    </div>
  );
}

function Slot83() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot84() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#feebec] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#ce2c31] text-[12px] whitespace-nowrap">退会予定</p>
      </div>
    </div>
  );
}

function IconClose8() {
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

function ChipsList8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose8 />
    </div>
  );
}

function Slot85() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList8 />
    </div>
  );
}

function Slot86() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/28 17:40</p>
        </div>
      </div>
    </div>
  );
}

function Slot87() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/28 17:40</p>
        </div>
      </div>
    </div>
  );
}

function Slot88() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">90</p>
        </div>
      </div>
    </div>
  );
}

function Slot89() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">長期利用者</p>
        </div>
      </div>
    </div>
  );
}

function TableRow8() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot80 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot81 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot82 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot83 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot84 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot85 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot86 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot87 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot88 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot89 />
      </div>
    </div>
  );
}

function Slot90() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot91() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">しょうた</p>
        </div>
      </div>
    </div>
  );
}

function Slot92() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">涼宮翔太</p>
        </div>
      </div>
    </div>
  );
}

function Slot93() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">-</p>
        </div>
      </div>
    </div>
  );
}

function Slot94() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose9() {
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

function ChipsList9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose9 />
    </div>
  );
}

function Slot95() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList9 />
    </div>
  );
}

function Slot96() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2025/11/30 12:00</p>
        </div>
      </div>
    </div>
  );
}

function Slot97() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2025/11/30 12:00</p>
        </div>
      </div>
    </div>
  );
}

function Slot98() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">40</p>
        </div>
      </div>
    </div>
  );
}

function Slot99() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">再登録を検討中</p>
        </div>
      </div>
    </div>
  );
}

function TableRow9() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot90 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot91 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot92 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot93 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot94 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot95 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot96 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot97 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot98 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot99 />
      </div>
    </div>
  );
}

function Slot100() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot101() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">りな</p>
        </div>
      </div>
    </div>
  );
}

function Slot102() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">青山莉菜</p>
        </div>
      </div>
    </div>
  );
}

function Slot103() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot104() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose10() {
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

function ChipsList10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose10 />
    </div>
  );
}

function Slot105() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList10 />
    </div>
  );
}

function Slot106() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/18 14:55</p>
        </div>
      </div>
    </div>
  );
}

function Slot107() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/18 14:55</p>
        </div>
      </div>
    </div>
  );
}

function Slot108() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">98</p>
        </div>
      </div>
    </div>
  );
}

function Slot109() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">イベント参加予定</p>
        </div>
      </div>
    </div>
  );
}

function TableRow10() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot100 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot101 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot102 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot103 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot104 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot105 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot106 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot107 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot108 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot109 />
      </div>
    </div>
  );
}

function Slot110() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot111() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">けいこ</p>
        </div>
      </div>
    </div>
  );
}

function Slot112() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">伊藤恵子</p>
        </div>
      </div>
    </div>
  );
}

function Slot113() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot114() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose11() {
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

function ChipsList11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose11 />
    </div>
  );
}

function Slot115() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList11 />
    </div>
  );
}

function Slot116() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/05 10:10</p>
        </div>
      </div>
    </div>
  );
}

function Slot117() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/04/05 10:10</p>
        </div>
      </div>
    </div>
  );
}

function Slot118() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">75</p>
        </div>
      </div>
    </div>
  );
}

function Slot119() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">デモ依頼あり</p>
        </div>
      </div>
    </div>
  );
}

function TableRow11() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot110 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot111 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot112 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot113 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot114 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot115 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot116 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot117 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot118 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot119 />
      </div>
    </div>
  );
}

function Slot120() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot121() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たかゆき</p>
        </div>
      </div>
    </div>
  );
}

function Slot122() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">小野孝之</p>
        </div>
      </div>
    </div>
  );
}

function Slot123() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot124() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose12() {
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

function ChipsList12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose12 />
    </div>
  );
}

function Slot125() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList12 />
    </div>
  );
}

function Slot126() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/01/25 15:35</p>
        </div>
      </div>
    </div>
  );
}

function Slot127() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/01/25 15:35</p>
        </div>
      </div>
    </div>
  );
}

function Slot128() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">82</p>
        </div>
      </div>
    </div>
  );
}

function Slot129() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">VIP顧客</p>
        </div>
      </div>
    </div>
  );
}

function TableRow12() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot120 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot121 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot122 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot123 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot124 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot125 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot126 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot127 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot128 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot129 />
      </div>
    </div>
  );
}

function Slot130() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot131() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">なおみ</p>
        </div>
      </div>
    </div>
  );
}

function Slot132() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">角田直美</p>
        </div>
      </div>
    </div>
  );
}

function Slot133() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot134() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose13() {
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

function ChipsList13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose13 />
    </div>
  );
}

function Slot135() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList13 />
    </div>
  );
}

function Slot136() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/10 11:45</p>
        </div>
      </div>
    </div>
  );
}

function Slot137() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/02/10 11:45</p>
        </div>
      </div>
    </div>
  );
}

function Slot138() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">68</p>
        </div>
      </div>
    </div>
  );
}

function Slot139() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">アップグレード検討中</p>
        </div>
      </div>
    </div>
  );
}

function TableRow13() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot130 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot131 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot132 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot133 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot134 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot135 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot136 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot137 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot138 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot139 />
      </div>
    </div>
  );
}

function Slot140() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot141() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">ひろし</p>
        </div>
      </div>
    </div>
  );
}

function Slot142() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">鬼頭宏</p>
        </div>
      </div>
    </div>
  );
}

function Slot143() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot144() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">招待中</p>
      </div>
    </div>
  );
}

function IconClose14() {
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

function ChipsList14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose14 />
    </div>
  );
}

function Slot145() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList14 />
    </div>
  );
}

function Slot146() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2025/10/15 09:30</p>
        </div>
      </div>
    </div>
  );
}

function Slot147() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2025/10/15 09:30</p>
        </div>
      </div>
    </div>
  );
}

function Slot148() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">55</p>
        </div>
      </div>
    </div>
  );
}

function Slot149() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">改善要望あり</p>
        </div>
      </div>
    </div>
  );
}

function TableRow14() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot140 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot141 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot142 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot143 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot144 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot145 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot146 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot147 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot148 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot149 />
      </div>
    </div>
  );
}

function Slot150() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot151() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot152() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">石川辰徳</p>
        </div>
      </div>
    </div>
  );
}

function Slot153() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot154() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose15() {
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

function ChipsList15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose15 />
    </div>
  );
}

function Slot155() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList15 />
    </div>
  );
}

function Slot156() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot157() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot158() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot159() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow15() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot150 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot151 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot152 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot153 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot154 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot155 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot156 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot157 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot158 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot159 />
      </div>
    </div>
  );
}

function Slot160() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot161() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot162() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">石川辰徳</p>
        </div>
      </div>
    </div>
  );
}

function Slot163() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot164() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="list">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">公式</p>
      </div>
    </div>
  );
}

function IconClose16() {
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

function ChipsList16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <List1 />
      <IconClose16 />
    </div>
  );
}

function Slot165() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList16 />
    </div>
  );
}

function Slot166() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot167() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot168() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot169() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow16() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot160 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot161 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot162 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot163 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot164 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot165 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot166 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot167 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot168 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot169 />
      </div>
    </div>
  );
}

function Slot170() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot171() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot172() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">石川辰徳</p>
        </div>
      </div>
    </div>
  );
}

function Slot173() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot174() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="list">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">公式</p>
      </div>
    </div>
  );
}

function IconClose17() {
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

function ChipsList17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <List2 />
      <IconClose17 />
    </div>
  );
}

function Slot175() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList17 />
    </div>
  );
}

function Slot176() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot177() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot178() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot179() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow17() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot170 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot171 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot172 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot173 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot174 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot175 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot176 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot177 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot178 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot179 />
      </div>
    </div>
  );
}

function Slot180() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot181() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot182() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">石川辰徳</p>
        </div>
      </div>
    </div>
  );
}

function Slot183() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot184() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose18() {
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

function ChipsList18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose18 />
    </div>
  );
}

function Slot185() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList18 />
    </div>
  );
}

function Slot186() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot187() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot188() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot189() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow18() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot180 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot181 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot182 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot183 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot184 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot185 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot186 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot187 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot188 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot189 />
      </div>
    </div>
  );
}

function Slot190() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">102829</p>
        </div>
      </div>
    </div>
  );
}

function Slot191() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="relative shrink-0 size-[24px]" data-name="Avatar">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="24" src={imgAvatar} width="24" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">たつ</p>
        </div>
      </div>
    </div>
  );
}

function Slot192() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">石川辰徳</p>
        </div>
      </div>
    </div>
  );
}

function Slot193() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#202020] text-[14px] text-ellipsis whitespace-nowrap">
          <p className="leading-none overflow-hidden text-ellipsis">samothraki_nike_wind@yahoo.co.jp</p>
        </div>
      </div>
    </div>
  );
}

function Slot194() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">コミュニティ利用中</p>
      </div>
    </div>
  );
}

function IconClose19() {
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

function ChipsList19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="chipsList">
      <div className="bg-[#8d8d8d] content-stretch flex gap-[8px] h-[28px] items-center justify-center px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="Chips">
        <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">会員</p>
      </div>
      <IconClose19 />
    </div>
  );
}

function Slot195() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <ChipsList19 />
    </div>
  );
}

function Slot196() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot197() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">2026/03/10 15:20</p>
        </div>
      </div>
    </div>
  );
}

function Slot198() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">95</p>
        </div>
      </div>
    </div>
  );
}

function Slot199() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-w-px overflow-clip relative" data-name="Slot">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-name="TableDataBasic">
        <div className="flex flex-col font-['Hiragino_Sans:W4',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">
          <p className="leading-none">大切なメモをとりますが</p>
        </div>
      </div>
    </div>
  );
}

function TableRow19() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0" data-name="TableRow">
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[110px]" data-name="Table/TableCell">
        <Slot190 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot191 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[150px]" data-name="Table/TableCell">
        <Slot192 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[300px]" data-name="Table/TableCell">
        <Slot193 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[290px]" data-name="Table/TableCell">
        <Slot194 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[250px]" data-name="Table/TableCell">
        <Slot195 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot196 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[175px]" data-name="Table/TableCell">
        <Slot197 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[100px]" data-name="Table/TableCell">
        <Slot198 />
      </div>
      <div className="content-stretch flex h-[60px] items-center px-[20px] py-[16px] relative shrink-0 w-[200px]" data-name="Table/TableCell">
        <Slot199 />
      </div>
    </div>
  );
}

function TableBody() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-name="TableBody">
      <TableRow />
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
      <TableRow10 />
      <TableRow11 />
      <TableRow12 />
      <TableRow13 />
      <TableRow14 />
      <TableRow15 />
      <TableRow16 />
      <TableRow17 />
      <TableRow18 />
      <TableRow19 />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Page1() {
  return (
    <div className="bg-[#202020] content-stretch flex flex-col items-center justify-center p-[10px] relative shrink-0 size-[30px]" data-name="page">
      <div aria-hidden="true" className="absolute border border-[#646464] border-solid inset-0 pointer-events-none" />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white w-full">1</p>
    </div>
  );
}

function Page2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative shrink-0 size-[30px]" data-name="page">
      <div aria-hidden="true" className="absolute border border-[#646464] border-solid inset-0 pointer-events-none" />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] w-full">2</p>
    </div>
  );
}

function Page3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative shrink-0 size-[30px]" data-name="page">
      <div aria-hidden="true" className="absolute border border-[#646464] border-solid inset-0 pointer-events-none" />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">12</p>
    </div>
  );
}

function Page4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative shrink-0 size-[30px]" data-name="page">
      <div aria-hidden="true" className="absolute border border-[#646464] border-solid inset-0 pointer-events-none" />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevronright">
        <div className="absolute bottom-0 left-1/4 right-[19.39%] top-0" data-name="chevron-right">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
            <path d={svgPaths.p35bc4b80} fill="var(--fill-0, #202020)" id="chevron-right" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Page() {
  return (
    <div className="content-stretch flex gap-[12px] items-center justify-center py-[24px] relative shrink-0 w-full" data-name="page">
      <Page1 />
      <Page2 />
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">…</p>
      <Page3 />
      <Page4 />
    </div>
  );
}

function MainContents() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[16px] relative shrink-0 w-[1963px]" data-name="MainContents">
      <div className="content-stretch flex gap-[8px] h-[83px] items-center overflow-clip py-[24px] relative shrink-0 w-full" data-name="PageTitle">
        <p className="flex-[1_0_0] font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] min-w-px not-italic relative text-[#202020] text-[24px]">ファンステータス</p>
        <div className="bg-[#202020] content-stretch flex gap-[6px] h-[32px] items-center px-[12px] py-[8px] relative rounded-[4px] shrink-0" data-name="Button">
          <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">コミュニティに招待する</p>
        </div>
      </div>
      <TableControls />
      <Table />
      <Page />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-name="Body">
      <SideMenu />
      <MainContents />
    </div>
  );
}

export default function Users() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="ファン一覧＞ファンステータス (/users)">
      <CrearirAdminHeader />
      <Body />
    </div>
  );
}