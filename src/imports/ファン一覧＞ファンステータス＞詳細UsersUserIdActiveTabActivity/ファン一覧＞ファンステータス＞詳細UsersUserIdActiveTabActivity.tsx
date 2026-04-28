import svgPaths from "./svg-7iz5cvh41b";
import imgImage13 from "./31036443ec8be2e69202bdfeac7ae0e9b014377e.png";
import imgImage8 from "./165d124331494d851f0f96fb3940e322611d2e90.png";
import { imgGroup, imgGroup1 } from "./svg-x33xz";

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
          <path d={svgPaths.p2b525600} fill="url(#paint0_linear_6_1349)" id="Vector_7" />
          <path d={svgPaths.p36e2e700} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p7e8fc80} fill="url(#paint1_linear_6_1349)" id="Vector_9" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_6_1349" x1="3.44241" x2="10.5308" y1="20.5312" y2="16.3698">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_6_1349" x1="13.5859" x2="20.4539" y1="7.92889" y2="3.89706">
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
      <p className="font-['SF_Pro_Text:Regular','Noto_Sans_JP:Regular',sans-serif] leading-[24px] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wght' 400", fontFeatureSettings: "'case'" }}>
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
    <div className="bg-[#151515] content-stretch flex h-[80px] items-center justify-between overflow-clip px-[32px] py-[10px] relative shrink-0 w-[1440px]" data-name="CrearirAdminHeader">
      <HeaderLogo />
      <Account />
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
    <div className="bg-[#646464] content-stretch flex flex-col h-[1163px] items-start justify-between overflow-clip p-[8px] relative shrink-0 w-[240px]" data-name="sideMenu">
      <Frame />
      <Frame1 />
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="name">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#202020] text-[24px] whitespace-nowrap">まいこ</p>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="list">
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">管理者</p>
      </div>
      <div className="bg-[#e8e8e8] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[12px] whitespace-nowrap">公式</p>
      </div>
    </div>
  );
}

function FanTitle() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0" data-name="fanTitle">
      <Name />
      <List />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <div className="relative rounded-[140px] shrink-0 size-[83px]" data-name="image 8">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[140px] size-full" src={imgImage8} />
      </div>
      <FanTitle />
    </div>
  );
}

function UserNameTitle() {
  return (
    <div className="content-stretch flex items-center py-[24px] relative shrink-0 w-full" data-name="user_name_title">
      <Frame2 />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center py-[3px] relative size-full">
        <p className="font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#202020] text-[16px] whitespace-nowrap">エンゲージメント</p>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="title">
      <Heading />
      <div className="relative shrink-0 size-[18px]" data-name="question">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
          <div className="absolute inset-[8.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
              <path d={svgPaths.p6d3880} fill="var(--fill-0, #646464)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Value() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="value">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[#202020] text-[32px] whitespace-nowrap">88</p>
    </div>
  );
}

function Score() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="score">
      <Value />
      <div className="bg-white content-stretch flex gap-[4px] h-[24px] items-center justify-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-name="Label">
        <div aria-hidden="true" className="absolute border border-[#acd8fc] border-solid inset-0 pointer-events-none rounded-[6px]" />
        <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#0d74ce] text-[12px] whitespace-nowrap">素晴らしい</p>
      </div>
    </div>
  );
}

function ScoreContent() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="scoreContent">
      <Score />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="container">
      <Title />
      <ScoreContent />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[2.5%_2.92%_17.5%_8.75%]" data-name="Group">
      <div className="absolute inset-[-0.31%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 606 161">
          <g id="Group">
            <path d="M0 160.5H606" id="Vector" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 120.5H606" id="Vector_2" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 80.5H606" id="Vector_3" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 40.5H606" id="Vector_4" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
            <path d="M0 0.5H606" id="Vector_5" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[2.5%_2.92%_17.5%_8.75%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 607 160">
        <g id="Group">
          <path d="M0.5 0V160" id="Vector" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M101.5 0V160" id="Vector_2" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M202.5 0V160" id="Vector_3" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M303.5 0V160" id="Vector_4" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M404.5 0V160" id="Vector_5" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M505.5 0V160" id="Vector_6" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
          <path d="M606.5 0V160" id="Vector_7" stroke="var(--stroke-0, #E5E7EB)" strokeDasharray="3 3" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[2.5%_2.92%_17.5%_8.75%]" data-name="Group">
      <Group2 />
      <Group3 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[82.5%_89.43%_7.74%_6.78%]" data-name="Group">
      <div className="absolute inset-[82.5%_91.25%_14.5%_8.75%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_89.43%_7.74%_6.78%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/13</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[82.5%_74.71%_7.74%_21.5%]" data-name="Group">
      <div className="absolute inset-[82.5%_76.53%_14.5%_23.47%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_74.71%_7.74%_21.5%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/14</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[82.5%_59.99%_7.74%_36.37%]" data-name="Group">
      <div className="absolute inset-[82.5%_61.81%_14.5%_38.19%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_59.99%_7.74%_36.37%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/15</p>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[82.5%_45.26%_7.74%_50.95%]" data-name="Group">
      <div className="absolute inset-[82.5%_47.08%_14.5%_52.92%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_45.26%_7.74%_50.95%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/16</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[82.5%_30.54%_7.74%_65.82%]" data-name="Group">
      <div className="absolute inset-[82.5%_32.36%_14.5%_67.64%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_30.54%_7.74%_65.82%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/17</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[82.5%_15.82%_7.74%_80.54%]" data-name="Group">
      <div className="absolute inset-[82.5%_17.64%_14.5%_82.36%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_15.82%_7.74%_80.54%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/18</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[82.5%_1.09%_7.74%_95.12%]" data-name="Group">
      <div className="absolute inset-[82.5%_2.92%_14.5%_97.08%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 6">
            <path d="M0.5 6V0" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[84.76%_1.09%_7.74%_95.12%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-center whitespace-nowrap">4/19</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[82.5%_1.09%_7.74%_6.78%]" data-name="Group">
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[82.5%_1.09%_7.74%_6.78%]" data-name="Group">
      <div className="absolute inset-[82.5%_2.92%_17.5%_8.75%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 606 1">
            <path d="M0 0.5H606" id="Vector" stroke="var(--stroke-0, #666666)" />
          </svg>
        </div>
      </div>
      <Group5 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[78.63%_91.25%_13.87%_5.39%]" data-name="Group">
      <div className="absolute inset-[82.5%_91.25%_17.5%_7.87%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[78.63%_92.42%_13.87%_5.39%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-right whitespace-nowrap">60</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[58.63%_91.25%_33.87%_5.39%]" data-name="Group">
      <div className="absolute inset-[62.5%_91.25%_37.5%_7.87%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[58.63%_92.42%_33.87%_5.39%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-right whitespace-nowrap">70</p>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[38.63%_91.25%_53.87%_5.39%]" data-name="Group">
      <div className="absolute inset-[42.5%_91.25%_57.5%_7.87%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[38.63%_92.42%_53.87%_5.39%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-right whitespace-nowrap">80</p>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[18.63%_91.25%_73.87%_5.39%]" data-name="Group">
      <div className="absolute inset-[22.5%_91.25%_77.5%_7.87%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[18.63%_92.42%_73.87%_5.39%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-right whitespace-nowrap">90</p>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[0.63%_91.25%_91.87%_4.52%]" data-name="Group">
      <div className="absolute inset-[2.5%_91.25%_97.5%_7.87%]" data-name="Vector">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 1">
            <path d="M0 0.5H6" id="Vector" stroke="var(--stroke-0, #E5E7EB)" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.63%_92.42%_91.87%_4.52%] leading-[normal] not-italic text-[#6b7280] text-[12px] text-right whitespace-nowrap">100</p>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents inset-[0.63%_91.25%_13.87%_4.52%]" data-name="Group">
      <Group15 />
      <Group16 />
      <Group17 />
      <Group18 />
      <Group19 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[0.63%_91.25%_13.87%_4.52%]" data-name="Group">
      <div className="absolute inset-[2.5%_91.25%_17.5%_8.75%]" data-name="Vector">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 160">
            <path d="M0.5 0V160" id="Vector" stroke="var(--stroke-0, #666666)" />
          </svg>
        </div>
      </div>
      <Group14 />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[16.16%_2.71%_17.13%_8.75%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-16.321px] mask-size-[606px_149px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <div className="absolute inset-[-0.72%_0_-0.2%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 607.492 134.66">
          <g id="Group">
            <path d={svgPaths.p1637d7f0} fill="url(#paint0_linear_6_1944)" fillOpacity="0.6" id="Vector" stroke="var(--stroke-0, #ACD8FC)" strokeWidth="0.963184" />
            <path d={svgPaths.p25069760} id="Vector_2" stroke="var(--stroke-0, #ACD8FC)" strokeWidth="1.92637" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_6_1944" x1="0.0847066" x2="0.0847066" y1="-9.88066" y2="134.333">
              <stop offset="0.05" stopColor="#5CA1F6" stopOpacity="0.15" />
              <stop offset="0.95" stopColor="#5C94F6" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents inset-[16.16%_2.71%_17.13%_8.75%]" data-name="Group">
      <Group23 />
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[8%_2.92%_17.5%_8.75%]" data-name="Clip path group">
      <Group22 />
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[8%_2.92%_17.5%_8.75%]" data-name="Group">
      <ClipPathGroup />
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[8%_2.92%_17.5%_8.75%]" data-name="Group">
      <Group21 />
    </div>
  );
}

function Surface() {
  return (
    <div className="absolute h-[200px] left-0 overflow-clip top-0 w-[686px]" data-name="Surface">
      <Group1 />
      <Group4 />
      <Group13 />
      <Group20 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[200px] relative shrink-0 w-full" data-name="Container">
      <Surface />
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[232px] items-start pt-[16px] px-[16px] relative rounded-[10px] shrink-0 w-[718px]" data-name="Container">
      <Container3 />
    </div>
  );
}

function Graph() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="graph">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[#646464] text-[16px] w-[min-content]">推移</p>
      <Container2 />
    </div>
  );
}

function MetricCard() {
  return (
    <div className="bg-[#e6f4fe] content-stretch flex flex-col gap-[20px] items-start justify-center px-[20px] py-[24px] relative rounded-[16px] shrink-0" data-name="MetricCard">
      <div aria-hidden="true" className="absolute border border-[#acd8fc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container1 />
      <Graph />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="title">
      <p className="flex-[1_0_0] font-['Hiragino_Sans:W7',sans-serif] leading-[1.6] min-w-px not-italic relative text-[#646464] text-[16px]">直近のアクティビティ</p>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="item">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none relative shrink-0 text-[#202020] w-full">最終ログイン</p>
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] relative shrink-0 text-[#646464] w-full">2026/03/10 15:20</p>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="item">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none relative shrink-0 text-[#202020] w-full">最近のコメント</p>
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] relative shrink-0 text-[#646464] w-full">素晴らしいコンテンツありがとうございます（2026/03/15 15:00）</p>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[14px] w-full" data-name="item">
      <p className="font-['Hiragino_Sans:W7',sans-serif] leading-none relative shrink-0 text-[#202020] w-full">最近の購入</p>
      <p className="font-['Hiragino_Sans:W4',sans-serif] leading-[1.6] relative shrink-0 text-[#646464] w-full">期間限定コンサル（2026/03/15 15:00）</p>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="list">
      <Item />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
            <line id="Line" stroke="var(--stroke-0, #D9D9D9)" x2="1076" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Item1 />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
            <line id="Line" stroke="var(--stroke-0, #D9D9D9)" x2="1076" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Item2 />
    </div>
  );
}

function Content1() {
  return (
    <div className="bg-[#f9f9f9] relative rounded-[16px] shrink-0 w-full" data-name="Content">
      <div className="overflow-x-auto overflow-y-clip size-full">
        <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
          <List1 />
        </div>
      </div>
    </div>
  );
}

function Box() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="box">
      <Title1 />
      <Content1 />
    </div>
  );
}

function Content() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="overflow-x-auto overflow-y-clip size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start px-[16px] py-[24px] relative size-full">
          <MetricCard />
          <Box />
        </div>
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative" data-name="MainContent">
      <div className="overflow-x-auto overflow-y-clip size-full">
        <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
          <div className="content-stretch flex gap-[8px] items-center py-[4px] relative shrink-0" data-name="Breadcrumb">
            <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="BreadcrumbItem">
              <p className="[text-decoration-skip-ink:none] decoration-solid font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] underline whitespace-nowrap">ファンステータス</p>
            </div>
            <div className="overflow-clip relative shrink-0 size-[12px]" data-name="chevronright">
              <div className="absolute h-[16px] left-[3.55px] top-0 w-[8.898px]" data-name="chevron-right">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.89815 16">
                  <path d={svgPaths.p35bc4b80} fill="var(--fill-0, #BBBBBB)" id="chevron-right" />
                </svg>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="BreadcrumbItem">
              <p className="font-['Hiragino_Sans:W4',sans-serif] leading-none not-italic relative shrink-0 text-[#202020] text-[14px] whitespace-nowrap">ファン詳細</p>
            </div>
          </div>
          <UserNameTitle />
          <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Tab">
            <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
            <div className="content-stretch flex items-center justify-center min-w-[100px] px-[12px] py-[8px] relative shrink-0 w-[100px]" data-name="_TabItem">
              <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[#8d8d8d] text-[16px] text-center">基本情報</p>
            </div>
            <div className="content-stretch flex items-center justify-center min-w-[100px] px-[12px] py-[8px] relative shrink-0 w-[100px]" data-name="_TabItem">
              <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[#8d8d8d] text-[16px] text-center">コミュニティプロフィール</p>
            </div>
            <div className="content-stretch flex items-center justify-center min-w-[100px] px-[12px] py-[8px] relative shrink-0 w-[100px]" data-name="_TabItem">
              <div aria-hidden="true" className="absolute border-[#5eb1ef] border-b-2 border-solid inset-0 pointer-events-none" />
              <p className="flex-[1_0_0] font-['Hiragino_Sans:W7',sans-serif] leading-none min-w-px not-italic relative text-[#202020] text-[16px] text-center">アクティビティ</p>
            </div>
            <div className="content-stretch flex items-center justify-center min-w-[100px] px-[12px] py-[8px] relative shrink-0 w-[100px]" data-name="_TabItem">
              <p className="flex-[1_0_0] font-['Hiragino_Sans:W4',sans-serif] leading-none min-w-px not-italic relative text-[#8d8d8d] text-[16px] text-center">決済情報</p>
            </div>
          </div>
          <Content />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[12px] h-[1165px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <SideMenu />
      <MainContent />
    </div>
  );
}

export default function UsersUserIdActiveTabActivity() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="ファン一覧＞ファンステータス＞詳細 (/users/${userId}?activeTab=activity)">
      <CrearirAdminHeader />
      <Container />
    </div>
  );
}