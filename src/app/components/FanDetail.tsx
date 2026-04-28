import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChevronRight, ChevronDown, X } from 'lucide-react';
import svgPaths from "../../imports/ファン一覧＞ファンステータス＞詳細UsersUserId-1/svg-gehsji358j";
import toastSvgPaths from "../../imports/Toast/svg-u2ulrgw2nb";
import imgImage13 from "../../../head_img.avif";
import imgAvatarDefault from "../../imports/ファン一覧＞ファンステータス＞詳細UsersUserId-1/165d124331494d851f0f96fb3940e322611d2e90.png";
import { imgGroup } from "../../imports/ファン一覧＞ファンステータス＞詳細UsersUserId-1/svg-sbyjl";
import { usePattern } from '../context/PatternContext';
import { mockFansByPattern } from '../data/fans';

function Logo() {
  return (
    <div className="h-[23.089px] relative shrink-0 w-[98px]">
      <div className="absolute inset-[0_0_0.02%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_0.001px] mask-size-[280px_65.969px]" style={{ maskImage: `url('${imgGroup}')` }}>
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 98.0018 23.0855">
          <g>
            <path d={svgPaths.p2e2f1e00} fill="white" />
            <path d={svgPaths.p32150900} fill="white" />
            <path d={svgPaths.p2f8de700} fill="white" />
            <path d={svgPaths.p2c66e420} fill="white" />
            <path d={svgPaths.p30098640} fill="white" />
            <path d={svgPaths.p5150c00} fill="white" />
            <path d={svgPaths.p2b525600} fill="url(#paint0_linear)" />
            <path d={svgPaths.p36e2e700} fill="white" />
            <path d={svgPaths.p7e8fc80} fill="url(#paint1_linear)" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear" x1="3.44241" x2="10.5308" y1="20.5312" y2="16.3698">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear" x1="13.5859" x2="20.4539" y1="7.92889" y2="3.89706">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function FanDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { displayPattern } = usePattern();
  const fanIndex = parseInt(id || '0');
  const fans = mockFansByPattern[displayPattern];
  const fan = fans[fanIndex] || fans[0];

  const [activeTab, setActiveTab] = useState('basic');
  const [usageStatuses, setUsageStatuses] = useState(fan.usageStatuses);
  const [accountStatus, setAccountStatus] = useState('正常');
  const [memoText, setMemoText] = useState(fan.memo);
  const [tempMemoText, setTempMemoText] = useState(fan.memo);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const [withdrawalStep, setWithdrawalStep] = useState<1 | 2>(1);
  const [withdrawalDate, setWithdrawalDate] = useState('');
  const [withdrawalConfirmText, setWithdrawalConfirmText] = useState('');
  const [showMemberTypeModal, setShowMemberTypeModal] = useState(false);
  const [memberType, setMemberType] = useState('無料会員');
  const [showMemberTypeToast, setShowMemberTypeToast] = useState(false);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const formatWithdrawalDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${y}/${m}/${d}`;
  };

  const getWithdrawalBillingDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const billing = new Date(d.getFullYear(), d.getMonth() + 1, 5);
    return `${billing.getFullYear()}/${String(billing.getMonth() + 1).padStart(2, '0')}/${String(billing.getDate()).padStart(2, '0')}`;
  };

  const openWithdrawalModal = () => {
    setWithdrawalStep(1);
    setWithdrawalDate('');
    setWithdrawalConfirmText('');
    setShowWithdrawalModal(true);
  };

  const closeWithdrawalModal = () => {
    setShowWithdrawalModal(false);
  };

  const baseScore = fan.score;
  const engagementData = [
    { id: 'day1', date: '4/13', score: Math.max(0, Math.min(100, baseScore - 3)) },
    { id: 'day2', date: '4/14', score: Math.max(0, Math.min(100, baseScore - 1)) },
    { id: 'day3', date: '4/15', score: Math.max(0, Math.min(100, baseScore + 2)) },
    { id: 'day4', date: '4/16', score: Math.max(0, Math.min(100, baseScore)) },
    { id: 'day5', date: '4/17', score: Math.max(0, Math.min(100, baseScore + 4)) },
    { id: 'day6', date: '4/18', score: Math.max(0, Math.min(100, baseScore + 7)) },
    { id: 'day7', date: '4/19', score: baseScore },
  ];

  const recentPurchases = [
    { name: '機能訓練コンサル', date: '2026/03/15 15:00' },
  ];

  const paymentMethod = 'クレジットカード';
  const servicePaymentStatuses = ['サービス販売決済完了', 'サービス販売決済失敗'];
  const paymentStatuses = displayPattern === 'community-only'
    ? fan.paymentStatuses.filter(s => !servicePaymentStatuses.includes(s))
    : fan.paymentStatuses;
  const plan = '一般会員';
  const billingAmount = fan.usageStatuses.includes('サービス販売購入者') ? '-' : '￥1,980 / 月';
  const contractPeriod = '04/01 〜 04/30';

  const purchaseHistory = [
    { date: '2026/04/08 17:36', item: '期間限定コンサル（注文番号：ORD-20260408-COTPIP8ENH）' },
    { date: '2026/04/01 10:21', item: 'デジタルコンテンツ（注文番号：ORD-20260408-COTPIP8ENH）' },
    { date: '2026/03/03 18:00', item: '1on1レッスン（注文番号：ORD-20260408-COTPIP8ENH）' },
    { date: '2026/03/03 18:00', item: '1on1レッスン（注文番号：ORD-20260408-COTPIP8ENH）' },
    { date: '2026/03/03 18:00', item: '1on1レッスン（注文番号：ORD-20260408-COTPIP8ENH）' },
  ];

  const handleSaveMemo = () => {
    setMemoText(tempMemoText);
    setShowToast(true);
  };

  const handleCancelMemo = () => {
    setTempMemoText(memoText);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  useEffect(() => {
    if (showMemberTypeToast) {
      const timer = setTimeout(() => setShowMemberTypeToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showMemberTypeToast]);

  useEffect(() => {
    setMemoText(fan.memo);
    setTempMemoText(fan.memo);
    setUsageStatuses(fan.usageStatuses);
  }, [fan.id, displayPattern]);

  const getStatusColor = (status: string) => {
    if (status === '退会予定') return 'bg-[#ffe5e5] text-[#b00020]';
    return 'bg-[#e8e8e8] text-[#202020]';
  };

  const getAccountStatusColor = (status: string) => {
    if (status === '正常') return 'bg-[#e6f6eb] text-[#218358]';
    if (status === '停止中') return 'bg-[#fff4e5] text-[#e65100]';
    if (status === 'ロック中') return 'bg-[#ffe5e5] text-[#b00020]';
    return 'bg-[#e8e8e8] text-[#202020]';
  };

  const getEngagementStyle = (score: number) => {
    if (score >= 80) {
      return {
        bgColor: 'bg-[#dde9f5]',
        textColor: 'text-[#3b82f6]',
        borderColor: 'border-[#3b82f6]',
        message: '素晴らしい'
      };
    } else if (score >= 60) {
      return {
        bgColor: 'bg-[#e8f5e9]',
        textColor: 'text-[#4caf50]',
        borderColor: 'border-[#4caf50]',
        message: 'その調子！'
      };
    } else if (score >= 30) {
      return {
        bgColor: 'bg-[#fff9e6]',
        textColor: 'text-[#ff9800]',
        borderColor: 'border-[#ff9800]',
        message: 'エンゲージメントが下がってます'
      };
    } else {
      return {
        bgColor: 'bg-[#ffe5e5]',
        textColor: 'text-[#f44336]',
        borderColor: 'border-[#f44336]',
        message: '今すぐエンゲージメントを高めよう'
      };
    }
  };

  const currentEngagementScore = fan.score;
  const engagementStyle = getEngagementStyle(currentEngagementScore);

  return (
    <div className="size-full flex flex-col bg-[#f5f5f5]">
      <header className="bg-[#151515] h-[80px] shrink-0 w-full">
        <div className="flex items-center justify-between px-8 h-full">
          <div className="flex gap-6 items-center">
            <Logo />
            <p className="text-white text-base">管理画面</p>
          </div>
          <div className="flex gap-6 items-center">
            <div className="relative p-2">
              <svg className="size-6" fill="none" viewBox="0 0 22 25.147">
                <path d={svgPaths.p1afb7d80} fill="white" />
              </svg>
              <div className="absolute right-1 top-1 size-2 bg-[#B00020] rounded-full border-2 border-[#151515]" />
            </div>
            <p className="text-white text-sm">FANTSデモ</p>
            <div className="bg-[#8d8d8d] w-[110px] border border-[#fcfcfc]">
              <img alt="" className="w-full h-auto" src={imgImage13} />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="bg-[#3d3d3d] w-[224px] shrink-0 flex flex-col">
          <div className="p-4">
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 16 14">
                <path d={svgPaths.p1fdaa780} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ダッシュボード</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 16.612 16.614">
                <path d={svgPaths.p32ec180} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">グロース</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 15.556">
                <path d={svgPaths.p1384f800} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">コンテンツ投稿</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="bg-[#646464] mt-2 rounded">
              <div className="flex items-center gap-2 px-2 py-2 cursor-pointer"><svg className="size-5" fill="none" viewBox="0 0 17.5 20">
                  <path d={svgPaths.p24e23400} fill="white" />
                </svg><p className="flex-1 text-white text-sm">ファン一覧</p><ChevronDown className="size-4 text-white" /></div>
              <div className="flex flex-col gap-1 bg-[#3d3d3d]">
                <div className="bg-white py-2 pl-9 pr-2 text-left cursor-pointer" onClick={() => navigate('/')}>
                  <p className="text-sm text-black">ファンステータス</p>
                </div>
                <div className="bg-[#646464] py-2 pl-9 pr-2 text-left cursor-pointer hover:bg-[#7d7d7d]">
                  <p className="text-sm text-white">グループ</p>
                </div>
                <div className="bg-[#646464] py-2 pl-9 pr-2 text-left cursor-pointer hover:bg-[#7d7d7d]">
                  <p className="text-sm text-white">プロフィール項目</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded mt-2">
              <svg className="size-5" fill="none" viewBox="0 0 20 20.002">
                <path d={svgPaths.p29f81680} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">アプリ配信</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 18.125">
                <path d={svgPaths.pe1b5580} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">決済</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 17.5 16.925">
                <path d={svgPaths.p2dbc0d00} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ショップ</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 14">
                <path d={svgPaths.p16320f80} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ライブ配信</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 19.331 20">
                <path d={svgPaths.p23c48900} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">サービス配信</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
          </div>
          <div className="mt-auto p-4 border-t border-[#646464]">
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 17.5">
                <path d={svgPaths.p3f1fa000} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">お問い合わせ</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 17.5">
                <path d={svgPaths.p3f1fa000} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ログアウト</p>
              <svg className="size-4" fill="none" viewBox="0 0 8.898 16">
                <path d={svgPaths.p35bc4b80} fill="white" />
              </svg>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-auto bg-white">
          <div className="px-8 py-4 border-b border-[#e0e0e0]">
            <div className="flex items-center gap-2 text-sm text-[#646464]">
              <span className="cursor-pointer hover:text-[#202020]" onClick={() => navigate('/')}>ファンステータス</span>
              <ChevronRight className="size-4" />
              <span className="text-[#202020]">ファン詳細</span>
            </div>
          </div>

          <div className="px-8 py-6 border-b border-[#e0e0e0]">
            <div className="flex items-center gap-4">
              <img src={fan.avatar} alt="ファン" className="size-20 rounded-full" />
              <div>
                <h1 className="text-2xl mb-2">{fan.displayName}</h1>
                <div className="flex gap-2">
                  {fan.role.map((r, index) => (
                    <div key={index} className="relative bg-[#8d8d8d] flex items-center justify-center px-3 py-1 rounded-full h-7">
                      <div className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-full" />
                      <p className="text-sm text-white relative">{r}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-[#e0e0e0]">
            <div className="flex px-8">
              <button
                onClick={() => setActiveTab('basic')}
                className={`px-4 py-3 text-sm border-b-2 ${
                  activeTab === 'basic'
                    ? 'border-[#151515] text-[#151515]'
                    : 'border-transparent text-[#646464] hover:text-[#202020]'
                }`}
              >
                基本情報
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-4 py-3 text-sm border-b-2 ${
                  activeTab === 'profile'
                    ? 'border-[#151515] text-[#151515]'
                    : 'border-transparent text-[#646464] hover:text-[#202020]'
                }`}
              >
                コミュニティプロフィール
              </button>
              <button
                onClick={() => setActiveTab('activity')}
                className={`px-4 py-3 text-sm border-b-2 ${
                  activeTab === 'activity'
                    ? 'border-[#151515] text-[#151515]'
                    : 'border-transparent text-[#646464] hover:text-[#202020]'
                }`}
              >
                アクティビティ
              </button>
              <button
                onClick={() => setActiveTab('payment')}
                className={`px-4 py-3 text-sm border-b-2 ${
                  activeTab === 'payment'
                    ? 'border-[#151515] text-[#151515]'
                    : 'border-transparent text-[#646464] hover:text-[#202020]'
                }`}
              >
                決済情報
              </button>
            </div>
          </div>

          <div className="px-8 py-6">
            {activeTab === 'basic' && (
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">利用状況・アカウント情報</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                    <div>
                      <div>
                        <label className="block text-sm text-[#646464] mb-1">利用状況</label>
                        <div className="flex gap-2 flex-wrap">
                          {usageStatuses.map((status, i) => (
                            <div key={i} className={`px-2 py-1 rounded text-xs ${getStatusColor(status)}`}>
                              {status}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div>
                        <label className="block text-sm text-[#646464] mb-1">アカウント情報</label>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <div className={`px-2 py-1 rounded text-xs ${getAccountStatusColor(accountStatus)}`}>
                              {accountStatus}
                            </div>
                          </div>
                          <button
                            onClick={openWithdrawalModal}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm border border-[#8d8d8d] rounded bg-white hover:bg-[#f5f5f5]"
                          >
                            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                            </svg>
                            退会処理
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">会員情報</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                    <div>
                      <div><label className="block text-sm text-[#646464] mb-1">ユーザーID</label><p className="text-sm">{fan.id}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">氏名</label><p className="text-sm">{fan.fullName}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">メールアドレス</label><p className="text-sm">{fan.email}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">電話番号</label><p className="text-sm">08088888888</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">性別</label><p className="text-sm">女性</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">生年月日</label><p className="text-sm">1995年6月18日</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">入会日</label><p className="text-sm">{fan.membershipFee}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">所属</label>{displayPattern === 'service-only' ? <p className="text-sm">-</p> : <p className="text-sm flex items-center gap-2"><span>スタンダード会員</span><span className="text-[#3b82f6]">·新規</span><span className="text-[#3b82f6] underline cursor-pointer">編集</span></p>}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">お届け先</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                    <div>
                      <div><label className="block text-sm text-[#646464] mb-1">氏名</label><p className="text-sm">{displayPattern === 'service-only' ? '-' : fan.fullName}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">電話番号</label><p className="text-sm">{displayPattern === 'service-only' ? '-' : '08088888888'}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">メールアドレス</label><p className="text-sm">{displayPattern === 'service-only' ? '-' : fan.email}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">郵便番号</label><p className="text-sm">{displayPattern === 'service-only' ? '-' : '12345678'}</p></div>
                      <div className="h-0 relative my-4"><svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1"><line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" /></svg></div>
                      <div><label className="block text-sm text-[#646464] mb-1">住所</label><p className="text-sm">{displayPattern === 'service-only' ? '-' : '愛知県名古屋市'}</p></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">メモ</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                    <textarea
                      value={tempMemoText}
                      onChange={(e) => setTempMemoText(e.target.value)}
                      maxLength={300}
                      className="w-full bg-white p-4 rounded border border-[#e0e0e0] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#3b82f6]"
                      rows={10}
                    />
                    <div className="text-right text-sm text-[#646464] mt-2">{tempMemoText.length}/300</div>
                    <div className="flex gap-2 mt-4 justify-end">
                      <button onClick={handleCancelMemo} className="px-4 py-2 text-sm text-[#646464] hover:text-[#202020]">キャンセル</button>
                      <button
                        onClick={handleSaveMemo}
                        disabled={tempMemoText === memoText}
                        className={`px-4 py-2 rounded text-sm ${
                          tempMemoText === memoText
                            ? 'bg-[#8d8d8d] text-[#d9d9d9] cursor-not-allowed'
                            : 'bg-[#151515] text-white hover:bg-[#2d2d2d]'
                        }`}
                      >
                        保存
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                {fan.usageStatuses.every(s => s === 'サービス販売購入者') ? (
                  <div className="flex flex-col gap-2">
                    <h2 className="text-base text-[#646464]">プロフィール内容</h2>
                    <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                      <p className="text-sm text-[#646464]">プロフィール内容の情報がありません</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col gap-2">
                      <h2 className="text-base text-[#646464]">プロフィール内容</h2>
                      <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                        <div>
                          <label className="block text-sm mb-1">入学したきっかけ</label>
                          <p className="text-sm text-[#646464]">スラドラマの面白い映画ドラマを観て重要者好きになる傾きを思うようになりました。運動分析、事前にも興味があります。住宅で現場構想が済いました。防犯学的もいいですし、学習して情報をYouTubeで公開したい、新進の事務を取りたい、教えられますか。書店の説明も特有の動画があります。自身も研究ことはこんなには進んでいませんが、多くの情報を探すことが多いため心に研究します。</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">出身地</label>
                          <p className="text-sm text-[#646464]">東京</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">お住まいの地域</label>
                          <p className="text-sm text-[#646464]">東京</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">職種</label>
                          <p className="text-sm text-[#646464]">機能訓練指導員</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">趣味・特技</label>
                          <p className="text-sm text-[#646464]">趣味　読書、ヒピシャヴァらキャンプをすることと。コロナ以前、新春にヒビタ映画鑑賞が好きくてていましたよね。サ当経過とヒ映画などの解釈を増築情報していて何らければらいますください。</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">好きなコト・モノ</label>
                          <p className="text-sm text-[#646464]">何でも創らせそうです。リラックできることが好きです。</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">最近の投稿や活動</label>
                          <p className="text-sm text-[#646464]">嫌味を分類しから、見た山しながら、少ない地はシゾッシウム事拡示拓をすらら、大人しことっちら自身のポイ新ヨらとなら、子供の利害の共感部防で続ても初めます今を頑張中平かわり（入さ案写）。NHKの「感染の件」は聞給力重要で保導します。</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">資格証</label>
                          <p className="text-sm text-[#646464]">理学療法士、柔道整復師に取りました。2024年7月〜</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">好きな言葉</label>
                          <p className="text-sm text-[#646464]">能語録、優勢美塾、本縮録、香港録</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">2026年の目標・戦略</label>
                          <p className="text-sm text-[#646464]">-</p>
                        </div>
                        <div className="h-0 relative my-4">
                          <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                            <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                        <div>
                          <label className="block text-sm mb-1">お持ちのSNSアカウント（URL）</label>
                          <p className="text-sm text-[#646464]">-</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-6">
                {displayPattern !== 'service-only' && <div className="flex flex-col gap-2">
                  <div className={`${engagementStyle.bgColor} rounded-[16px] p-6`}>
                    <div className="flex items-baseline gap-2 mb-4">
                      <h3 className="text-sm text-[#646464]">エンゲージメント</h3>
                      <div className="w-4 h-4 rounded-full border border-[#646464] flex items-center justify-center">
                        <span className="text-[10px] text-[#646464]">i</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl mb-1">{currentEngagementScore}</div>
                        <div className={`px-3 py-1 rounded-full border ${engagementStyle.borderColor} ${engagementStyle.textColor} text-xs`}>
                          {engagementStyle.message}
                        </div>
                      </div>
                    </div>
                    <div className="mb-2">
                      <h4 className="text-sm text-[#646464] mb-2">推移</h4>
                    </div>
                    <div className="bg-white rounded p-4 relative" style={{ height: '200px' }}>
                      <svg width="100%" height="100%" viewBox="0 0 1000 180" preserveAspectRatio="none">
                        {/* Y-axis labels */}
                        <text x="10" y="20" fontSize="10" fill="#646464">100</text>
                        <text x="10" y="65" fontSize="10" fill="#646464">80</text>
                        <text x="10" y="110" fontSize="10" fill="#646464">60</text>
                        <text x="10" y="155" fontSize="10" fill="#646464">40</text>

                        {/* X-axis labels */}
                        {engagementData.map((point, index) => (
                          <text
                            key={`x-label-${point.id}`}
                            x={80 + index * 130}
                            y="175"
                            fontSize="10"
                            fill="#646464"
                            textAnchor="middle"
                          >
                            {point.date}
                          </text>
                        ))}

                        {/* Line path */}
                        <polyline
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          points={engagementData.map((point, index) => {
                            const x = 80 + index * 130;
                            const y = 160 - (point.score * 1.4);
                            return `${x},${y}`;
                          }).join(' ')}
                          vectorEffect="non-scaling-stroke"
                        />

                        {/* Data points */}
                        {engagementData.map((point, index) => {
                          const x = 80 + index * 130;
                          const y = 160 - (point.score * 1.4);
                          return (
                            <g key={`point-group-${point.id}`}>
                              <circle
                                cx={x}
                                cy={y}
                                r="8"
                                fill="transparent"
                                onMouseEnter={() => setHoveredPoint(index)}
                                onMouseLeave={() => setHoveredPoint(null)}
                                style={{ cursor: 'pointer' }}
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r="3"
                                fill="#3b82f6"
                                pointerEvents="none"
                              />
                              {hoveredPoint === index && (
                                <>
                                  <rect
                                    x={x - 20}
                                    y={y - 30}
                                    width="40"
                                    height="20"
                                    fill="#202020"
                                    rx="4"
                                  />
                                  <text
                                    x={x}
                                    y={y - 17}
                                    fontSize="12"
                                    fill="white"
                                    textAnchor="middle"
                                  >
                                    {point.score}
                                  </text>
                                </>
                              )}
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                  </div>
                </div>}

                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">直近のアクティビティ</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6 space-y-4">
                    <div>
                      <h4 className="text-sm mb-2">最終ログイン</h4>
                      <p className="text-sm text-[#646464]">{fan.lastLogin}</p>
                    </div>
                    <div>
                      <h4 className="text-sm mb-2">最近のコメント</h4>
                      <p className="text-sm text-[#646464]">{displayPattern === 'service-only' ? '-' : `素晴らしいコンテンツありがとうございます (${fan.lastLogin})`}</p>
                    </div>
                    <div>
                      <h4 className="text-sm mb-2">最近の購入</h4>
                      {recentPurchases.length > 0 ? (
                        <div className="space-y-2">
                          {recentPurchases.map((purchase, index) => (
                            <p key={index} className="text-sm text-[#646464]">
                              {purchase.name} ({purchase.date})
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-[#646464]">購入品はありません</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="space-y-4">
                <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm mb-2">決済方法</p>
                      <p className="text-sm text-[#646464]">{paymentMethod}</p>
                    </div>
                    <div className="h-0 relative">
                      <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                        <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm mb-2">支払いステータス</p>
                      <div className="flex gap-2">
                        {paymentStatuses.map((status, index) => (
                          <div key={index} className="bg-[#e8e8e8] px-2 py-1 rounded text-xs">
                            {status}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="h-0 relative">
                      <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                        <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm mb-2">プラン</p>
                      <p className="text-sm text-[#646464]">{plan}</p>
                    </div>
                    <div className="h-0 relative">
                      <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                        <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm mb-2">請求額</p>
                      <p className="text-sm text-[#646464]">{billingAmount}</p>
                    </div>
                    <div className="h-0 relative">
                      <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                        <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm mb-2">契約期間</p>
                      <p className="text-sm text-[#646464]">{contractPeriod}</p>
                    </div>
                    <div className="h-0 relative">
                      <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                        <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm mb-2">会員種別</p>
                      <div className="flex items-center justify-between">
                        <div className="bg-[#e8e8e8] px-2 py-1 rounded text-xs inline-block">
                          {memberType}
                        </div>
                        {memberType === '無料会員' && (
                          <button
                            className="border border-[#d0d0d0] rounded px-4 py-2 text-sm hover:bg-gray-50"
                            onClick={() => setShowMemberTypeModal(true)}
                          >
                            有料会員に変更する
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-base text-[#646464]">購入履歴</h2>
                  <div className="bg-[#f9f9f9] rounded-[16px] p-6">
                    <div className="space-y-4">
                      {(showAllHistory ? purchaseHistory : purchaseHistory.slice(0, 5)).map((purchase, index) => (
                        <div key={index}>
                          <p className="text-sm mb-2">{purchase.date}</p>
                          <p className="text-sm text-[#646464]">{purchase.item}</p>
                          {index < (showAllHistory ? purchaseHistory : purchaseHistory.slice(0, 5)).length - 1 && (
                            <div className="h-0 relative mt-4">
                              <svg className="block w-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1076 1">
                                <line stroke="#D9D9D9" x2="1076" y1="0.5" y2="0.5" />
                              </svg>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex justify-center">
                      <button
                        onClick={() => setShowAllHistory(!showAllHistory)}
                        className="px-4 py-2 border border-[#8d8d8d] rounded bg-white text-sm hover:bg-[#f5f5f5] flex items-center gap-2"
                      >
                        <span>{showAllHistory ? '閉じる' : 'もっと見る'}</span>
                        <ChevronDown className={`size-4 transition-transform ${showAllHistory ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {showMemberTypeToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#00be71] text-white px-5 py-3 rounded-lg shadow-lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" stroke="white" strokeWidth="1.5" />
            <path d="M5.5 10L8.5 13L14.5 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-medium">有料会員に変更されました</span>
          <button onClick={() => setShowMemberTypeToast(false)} className="ml-4 text-white opacity-80 hover:opacity-100">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1L13 13M13 1L1 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {showMemberTypeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-[480px] px-8 py-8">
            <h2 className="text-xl font-bold mb-4">有料会員に変更する</h2>
            <p className="text-sm text-red-600 font-medium mb-2">一度有料会員へ変更すると、無料会員に戻すことはできません。。</p>
            <p className="text-sm text-[#3d3d3d] mb-8">変更後は現在のコミュニティからログアウトされ、プラン選択画面へと切り替わります。会員が継続してご利用いただくには、新たなプランへの加入が必要となります。</p>
            <div className="flex gap-3">
              <button
                className="flex-1 py-3 border border-[#d0d0d0] rounded-xl text-sm font-medium"
                onClick={() => setShowMemberTypeModal(false)}
              >キャンセル</button>
              <button
                className="flex-1 py-3 bg-[#202020] text-white rounded-xl text-sm font-medium"
                onClick={() => { setMemberType('有料会員'); setShowMemberTypeModal(false); setShowMemberTypeToast(true); }}
              >変更</button>
            </div>
          </div>
        </div>
      )}

      {showWithdrawalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          {withdrawalStep === 1 ? (
            <div className="bg-white rounded-2xl shadow-xl w-[480px] px-8 py-8">
              <h2 className="text-xl font-bold mb-3">退会処理</h2>
              <p className="text-sm text-[#646464] mb-6">指定した日程に退会処理が実施され、ログインできなくなります。</p>
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <label className="text-sm font-medium">退会日</label>
                  <span className="text-xs text-white bg-[#b00020] px-2 py-0.5 rounded">必須</span>
                  <div className="w-4 h-4 rounded-full border border-[#8d8d8d] flex items-center justify-center">
                    <span className="text-[10px] text-[#8d8d8d]">?</span>
                  </div>
                </div>
                <input
                  type="date"
                  min={tomorrowStr}
                  value={withdrawalDate}
                  onChange={(e) => setWithdrawalDate(e.target.value)}
                  className="w-full border border-[#d9d9d9] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
              <div className="flex gap-3">
                <button onClick={closeWithdrawalModal} className="flex-1 py-3 border border-[#d9d9d9] rounded-lg text-sm font-medium hover:bg-[#f5f5f5]">キャンセル</button>
                <button
                  onClick={() => setWithdrawalStep(2)}
                  disabled={!withdrawalDate}
                  className={`flex-1 py-3 rounded-lg text-sm font-medium ${withdrawalDate ? 'bg-[#151515] text-white hover:bg-[#2d2d2d]' : 'bg-[#d9d9d9] text-[#8d8d8d] cursor-not-allowed'}`}
                >確認画面へ</button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl w-[520px] px-8 py-8">
              <h2 className="text-xl font-bold mb-4">退会処理の最終確認</h2>
              <div className="bg-[#fff9e6] border border-[#ffe58f] rounded-lg px-4 py-3 flex items-center gap-2 mb-5">
                <svg className="size-4 text-[#b45309] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <p className="text-sm text-[#b45309]">退会後の復元は行えないのでご注意ください</p>
              </div>
              <div className="mb-5 border border-[#e0e0e0] rounded-lg overflow-hidden">
                <div className="flex px-4 py-3 text-sm">
                  <span className="text-[#646464] w-36 shrink-0">対象ユーザー</span>
                  <span>{fan.displayName}（{fan.fullName}）</span>
                </div>
                <div className="h-px bg-[#e0e0e0]" />
                <div className="flex px-4 py-3 text-sm">
                  <span className="text-[#646464] w-36 shrink-0">サービス利用期限</span>
                  <span>{formatWithdrawalDate(withdrawalDate)} 23:59まで</span>
                </div>
                <div className="h-px bg-[#e0e0e0]" />
                <div className="flex px-4 py-3 text-sm">
                  <span className="text-[#646464] w-36 shrink-0">決済</span>
                  <span>{getWithdrawalBillingDate(withdrawalDate)}以降の決済は発生しません</span>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <label className="text-sm font-medium">最終確認のため、「退会」と入力してください</label>
                  <span className="text-xs text-white bg-[#b00020] px-2 py-0.5 rounded shrink-0">必須</span>
                </div>
                <input
                  type="text"
                  placeholder="退会"
                  value={withdrawalConfirmText}
                  onChange={(e) => setWithdrawalConfirmText(e.target.value)}
                  className="w-full border border-[#d9d9d9] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
              <div className="flex gap-3">
                <button onClick={closeWithdrawalModal} className="flex-1 py-3 border border-[#d9d9d9] rounded-lg text-sm font-medium hover:bg-[#f5f5f5]">キャンセル</button>
                <button
                  disabled={withdrawalConfirmText !== '退会'}
                  onClick={() => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const selected = new Date(withdrawalDate);
                    if (selected > today) {
                      setUsageStatuses(['退会予定']);
                    }
                    closeWithdrawalModal();
                  }}
                  className={`flex-1 py-3 rounded-lg text-sm font-medium ${withdrawalConfirmText === '退会' ? 'bg-[#b00020] text-white hover:bg-[#8b0019]' : 'bg-[#d9d9d9] text-[#8d8d8d] cursor-not-allowed'}`}
                >退会を実行</button>
              </div>
            </div>
          )}
        </div>
      )}

      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-2">
          <div className="bg-[#00be71] flex gap-2 items-center p-3 rounded-lg shadow-[0px_2px_8px_1px_rgba(0,0,0,0.15)]">
            <svg className="size-5 shrink-0" fill="none" viewBox="0 0 20 20">
              <path d={toastSvgPaths.p32023b80} fill="white" />
            </svg>
            <p className="text-white text-sm">保存しました</p>
            <button onClick={() => setShowToast(false)} className="ml-2">
              <X className="size-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
