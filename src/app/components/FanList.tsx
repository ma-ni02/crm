import { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, Edit2, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import svgPaths from "../../imports/ファン一覧＞ファンステータスUsers/svg-oebuxi5nyr";
import imgImage13 from "../../../head_img.avif";
import { imgGroup } from "../../imports/ファン一覧＞ファンステータスUsers/svg-w8m1k";
import { usePattern, PATTERN_STATUSES, type DisplayPattern } from '../context/PatternContext';
import { type Fan, mockFansByPattern } from '../data/fans';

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

export default function FanList() {
  const navigate = useNavigate();
  const { displayPattern } = usePattern();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRoles, setExpandedRoles] = useState<{ [key: number]: boolean }>({});
  const [selectedRoles, setSelectedRoles] = useState<{ [key: number]: string[] }>({});
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [showRoleFilter, setShowRoleFilter] = useState(false);
  const [selectedRoleFilters, setSelectedRoleFilters] = useState<string[]>([]);
  const [showJoinDateFilter, setShowJoinDateFilter] = useState(false);
  const [selectedJoinDateFilters, setSelectedJoinDateFilters] = useState<string[]>([]);
  const [showLastLoginFilter, setShowLastLoginFilter] = useState(false);
  const [selectedLastLoginFilters, setSelectedLastLoginFilters] = useState<string[]>([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('');
  const [inviteGroup, setInviteGroup] = useState('');
  const [showInviteToast, setShowInviteToast] = useState(false);
  const [editingMemo, setEditingMemo] = useState<number | null>(null);
  const [memoValues, setMemoValues] = useState<{ [key: number]: string }>({});
  const [tempMemoValue, setTempMemoValue] = useState('');

  const currentFans = mockFansByPattern[displayPattern];
  const availableStatuses = PATTERN_STATUSES[displayPattern];

  useEffect(() => {
    setSelectedStatuses([]);
    setSelectedRoleFilters([]);
    setSelectedJoinDateFilters([]);
    setSelectedLastLoginFilters([]);
    setSearchQuery('');
    setExpandedRoles({});
    setEditingMemo(null);
  }, [displayPattern]);

  const statusFilterRef = useRef<HTMLDivElement>(null);
  const roleFilterRef = useRef<HTMLDivElement>(null);
  const joinDateFilterRef = useRef<HTMLDivElement>(null);
  const lastLoginFilterRef = useRef<HTMLDivElement>(null);

  const availableRoles = ['管理者', '公式', '会員'];
  const filterRoles = ['会員', '公式', '管理者'];
  const joinDateOptions = ['過去7日以内', '過去30日以内', '過去90日以内'];
  const lastLoginOptions = ['過去7日以内', '過去30日以内', '過去90日以内'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (statusFilterRef.current && !statusFilterRef.current.contains(event.target as Node)) {
        setShowStatusFilter(false);
      }
      if (roleFilterRef.current && !roleFilterRef.current.contains(event.target as Node)) {
        setShowRoleFilter(false);
      }
      if (joinDateFilterRef.current && !joinDateFilterRef.current.contains(event.target as Node)) {
        setShowJoinDateFilter(false);
      }
      if (lastLoginFilterRef.current && !lastLoginFilterRef.current.contains(event.target as Node)) {
        setShowLastLoginFilter(false);
      }
      if (!(event.target as Element).closest('[data-role-row]')) {
        setExpandedRoles({});
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (showInviteToast) {
      const timer = setTimeout(() => setShowInviteToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showInviteToast]);

  const toggleRoleExpansion = (index: number) => {
    setExpandedRoles(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleRole = (fanIndex: number, role: string) => {
    setSelectedRoles(prev => {
      const currentRoles = prev[fanIndex] || [];
      const newRoles = currentRoles.includes(role)
        ? currentRoles.filter(r => r !== role)
        : [...currentRoles, role];
      return { ...prev, [fanIndex]: newRoles };
    });
  };

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev =>
      prev.includes(status)
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  const toggleRoleFilter = (role: string) => {
    setSelectedRoleFilters(prev =>
      prev.includes(role)
        ? prev.filter(r => r !== role)
        : [...prev, role]
    );
  };

  const toggleJoinDateFilter = (option: string) => {
    setSelectedJoinDateFilters(prev =>
      prev.includes(option)
        ? prev.filter(o => o !== option)
        : [...prev, option]
    );
  };

  const toggleLastLoginFilter = (option: string) => {
    setSelectedLastLoginFilters(prev =>
      prev.includes(option)
        ? prev.filter(o => o !== option)
        : [...prev, option]
    );
  };

  const openMemoEdit = (index: number) => {
    setEditingMemo(index);
    setTempMemoValue(memoValues[index] || mockFans[index].memo);
  };

  const saveMemo = () => {
    if (editingMemo !== null) {
      setMemoValues(prev => ({ ...prev, [editingMemo]: tempMemoValue }));
      setEditingMemo(null);
    }
  };

  const cancelMemoEdit = () => {
    setEditingMemo(null);
    setTempMemoValue('');
  };

  const filteredFans = currentFans.filter((fan) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        fan.id.toLowerCase().includes(query) ||
        fan.displayName.toLowerCase().includes(query) ||
        fan.fullName.toLowerCase().includes(query) ||
        fan.email.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    if (selectedStatuses.length > 0 && !fan.usageStatuses.some(s => selectedStatuses.includes(s))) {
      return false;
    }

    if (selectedRoleFilters.length > 0 && !fan.role.some(r => selectedRoleFilters.includes(r))) {
      return false;
    }

    return true;
  });

  const handleRowClick = (fan: Fan) => {
    const originalIndex = currentFans.indexOf(fan);
    navigate(`/fan/${originalIndex !== -1 ? originalIndex : 0}`);
  };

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
            <div className="bg-[#646464] mt-2 rounded">
              <div className="flex items-center gap-2 px-2 py-2 cursor-pointer">
                <svg className="size-5" fill="none" viewBox="0 0 17.5 20">
                  <path d={svgPaths.p24e23400} fill="white" />
                </svg>
                <p className="flex-1 text-white text-sm">ファン一覧</p>
                <ChevronDown className="size-4 text-white" />
              </div>
              <div className="flex flex-col gap-1 bg-[#3d3d3d]">
                <div className="bg-white py-2 pl-9 pr-2 text-left">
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
              <p className="flex-1 text-white text-sm">ライブ配信</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 14">
                <path d={svgPaths.p16320f80} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">送配信</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 15.556">
                <path d={svgPaths.p1384f800} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ライブラリー</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 17.5 16.925">
                <path d={svgPaths.p2dbc0d00} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ショップ</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 18.125">
                <path d={svgPaths.pe1b5580} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">トーク配信</p>
            </div>
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 19.331 20">
                <path d={svgPaths.p23c48900} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">設定</p>
            </div>
          </div>
          <div className="mt-auto p-4 border-t border-[#646464]">
            <div className="flex items-center gap-2 px-2 py-2 hover:bg-[#646464] cursor-pointer rounded">
              <svg className="size-5" fill="none" viewBox="0 0 20 17.5">
                <path d={svgPaths.p3f1fa000} fill="white" />
              </svg>
              <p className="flex-1 text-white text-sm">ログアウト</p>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-auto p-8 bg-white">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="px-6 py-4 border-b border-[#e0e0e0] flex items-center justify-between">
              <h1 className="text-2xl">ファンステータス</h1>
              <button
                onClick={() => { setInviteEmail(''); setInviteRole(''); setInviteGroup(''); setShowInviteModal(true); }}
                className="bg-[#151515] text-white px-4 py-2 rounded text-sm hover:bg-[#2d2d2d]"
              >
                コミュニティに招待する
              </button>
            </div>

            <div className="px-6 py-4 border-b border-[#e0e0e0] flex items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-[#8d8d8d]" />
                <input
                  type="text"
                  placeholder="ID、表示名、氏名、メールアドレスで検索"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#e0e0e0] rounded focus:outline-none focus:border-[#3d3d3d]"
                />
              </div>
              <div className="flex gap-4">
                {(selectedStatuses.length > 0 || selectedRoleFilters.length > 0 || selectedJoinDateFilters.length > 0 || selectedLastLoginFilters.length > 0) && (
                  <button
                    onClick={() => {
                      setSelectedStatuses([]);
                      setSelectedRoleFilters([]);
                      setSelectedJoinDateFilters([]);
                      setSelectedLastLoginFilters([]);
                    }}
                    className="bg-white px-3 py-2 text-sm rounded flex items-center gap-2 hover:bg-[#f5f5f5]"
                  >
                    <X className="size-4 text-[#ce2c31]" />
                    <span className="text-[#ce2c31]">リセット</span>
                  </button>
                )}
                <div ref={statusFilterRef} className="relative">
                  <button
                    onClick={() => setShowStatusFilter(!showStatusFilter)}
                    className={`px-4 py-1 text-sm border border-[#d9d9d9] rounded flex items-center gap-2 hover:bg-[#f5f5f5] ${selectedStatuses.length > 0 ? 'text-[#202020]' : 'text-[#8d8d8d]'}`}
                  >
                    {selectedStatuses.length > 0 ? `${selectedStatuses[0]}${selectedStatuses.length > 1 ? '…' : ''}` : '利用状況'}
                    <ChevronDown className="size-4" />
                  </button>
                  {showStatusFilter && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] z-20 w-[280px]">
                      {availableStatuses.map((status) => (
                        <div key={status} className="h-12 flex items-center">
                          <div className="flex items-center gap-1 px-3 py-2 w-full hover:bg-[#f5f5f5] cursor-pointer" onClick={() => toggleStatus(status)}>
                            <div className="relative size-6 shrink-0">
                              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-5">
                                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                                  <path d="M17.1429 2.14286H2.85714C2.45536 2.14286 2.14286 2.5 2.14286 2.85714V17.1429C2.14286 17.5446 2.45536 17.8571 2.85714 17.8571H17.1429C17.5 17.8571 17.8571 17.5446 17.8571 17.1429V2.85714C17.8571 2.5 17.5 2.14286 17.1429 2.14286ZM2.85714 0H17.1429C18.7054 0 20 1.29464 20 2.85714V17.1429C20 18.75 18.7054 20 17.1429 20H2.85714C1.25 20 0 18.75 0 17.1429V2.85714C0 1.29464 1.25 0 2.85714 0Z" fill={selectedStatuses.includes(status) ? '#3b82f6' : '#E0E0E0'} />
                                </svg>
                                {selectedStatuses.includes(status) && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="size-4 bg-[#3b82f6] rounded-sm flex items-center justify-center"><svg className="size-3 text-white" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center h-8">
                              <p className="text-sm text-[#202020] whitespace-nowrap">{status}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div ref={roleFilterRef} className="relative">
                  <button
                    onClick={() => setShowRoleFilter(!showRoleFilter)}
                    className={`px-4 py-1 text-sm border border-[#d9d9d9] rounded flex items-center gap-2 hover:bg-[#f5f5f5] ${selectedRoleFilters.length > 0 ? 'text-[#202020]' : 'text-[#8d8d8d]'}`}
                  >
                    {selectedRoleFilters.length > 0 ? `${selectedRoleFilters[0]}${selectedRoleFilters.length > 1 ? '…' : ''}` : '役割'}
                    <ChevronDown className="size-4" />
                  </button>
                  {showRoleFilter && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] z-20 w-[200px]">
                      {filterRoles.map((role) => {
                        const disabled = displayPattern === 'service-only' && role === '公式';
                        return (
                        <div key={role} className={`h-12 flex items-center ${disabled ? 'opacity-40' : ''}`}>
                          <div
                            className={`flex items-center gap-1 px-3 py-2 w-full ${disabled ? 'cursor-not-allowed' : 'hover:bg-[#f5f5f5] cursor-pointer'}`}
                            onClick={() => !disabled && toggleRoleFilter(role)}
                          >
                            <div className="relative size-6 shrink-0">
                              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-5">
                                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                                  <path d="M17.1429 2.14286H2.85714C2.45536 2.14286 2.14286 2.5 2.14286 2.85714V17.1429C2.14286 17.5446 2.45536 17.8571 2.85714 17.8571H17.1429C17.5 17.8571 17.8571 17.5446 17.8571 17.1429V2.85714C17.8571 2.5 17.5 2.14286 17.1429 2.14286ZM2.85714 0H17.1429C18.7054 0 20 1.29464 20 2.85714V17.1429C20 18.75 18.7054 20 17.1429 20H2.85714C1.25 20 0 18.75 0 17.1429V2.85714C0 1.29464 1.25 0 2.85714 0Z" fill="#E0E0E0" />
                                </svg>
                                {selectedRoleFilters.includes(role) && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="size-4 bg-[#3b82f6] rounded-sm flex items-center justify-center"><svg className="size-3 text-white" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center h-8">
                              <p className="text-sm text-[#202020] whitespace-nowrap">{role}</p>
                            </div>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div ref={joinDateFilterRef} className="relative">
                  <button
                    onClick={() => setShowJoinDateFilter(!showJoinDateFilter)}
                    className={`px-4 py-1 text-sm border border-[#d9d9d9] rounded flex items-center gap-2 hover:bg-[#f5f5f5] ${selectedJoinDateFilters.length > 0 ? 'text-[#202020]' : 'text-[#8d8d8d]'}`}
                  >
                    {selectedJoinDateFilters.length > 0 ? `${selectedJoinDateFilters[0]}${selectedJoinDateFilters.length > 1 ? '…' : ''}` : '入会日'}
                    <ChevronDown className="size-4" />
                  </button>
                  {showJoinDateFilter && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] z-20 w-[200px]">
                      {joinDateOptions.map((option) => (
                        <div key={option} className="h-12 flex items-center">
                          <div className="flex items-center gap-1 px-3 py-2 w-full hover:bg-[#f5f5f5] cursor-pointer" onClick={() => toggleJoinDateFilter(option)}>
                            <div className="relative size-6 shrink-0">
                              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-5">
                                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                                  <path d="M17.1429 2.14286H2.85714C2.45536 2.14286 2.14286 2.5 2.14286 2.85714V17.1429C2.14286 17.5446 2.45536 17.8571 2.85714 17.8571H17.1429C17.5 17.8571 17.8571 17.5446 17.8571 17.1429V2.85714C17.8571 2.5 17.5 2.14286 17.1429 2.14286ZM2.85714 0H17.1429C18.7054 0 20 1.29464 20 2.85714V17.1429C20 18.75 18.7054 20 17.1429 20H2.85714C1.25 20 0 18.75 0 17.1429V2.85714C0 1.29464 1.25 0 2.85714 0Z" fill="#E0E0E0" />
                                </svg>
                                {selectedJoinDateFilters.includes(option) && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="size-4 bg-[#3b82f6] rounded-sm flex items-center justify-center"><svg className="size-3 text-white" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center h-8">
                              <p className="text-sm text-[#202020] whitespace-nowrap">{option}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div ref={lastLoginFilterRef} className="relative">
                  <button
                    onClick={() => setShowLastLoginFilter(!showLastLoginFilter)}
                    className={`px-4 py-1 text-sm border border-[#d9d9d9] rounded flex items-center gap-2 hover:bg-[#f5f5f5] ${selectedLastLoginFilters.length > 0 ? 'text-[#202020]' : 'text-[#8d8d8d]'}`}
                  >
                    {selectedLastLoginFilters.length > 0 ? `${selectedLastLoginFilters[0]}${selectedLastLoginFilters.length > 1 ? '…' : ''}` : '最終ログイン'}
                    <ChevronDown className="size-4" />
                  </button>
                  {showLastLoginFilter && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15)] z-20 w-[200px]">
                      {lastLoginOptions.map((option) => (
                        <div key={option} className="h-12 flex items-center">
                          <div className="flex items-center gap-1 px-3 py-2 w-full hover:bg-[#f5f5f5] cursor-pointer" onClick={() => toggleLastLoginFilter(option)}>
                            <div className="relative size-6 shrink-0">
                              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-5">
                                <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                                  <path d="M17.1429 2.14286H2.85714C2.45536 2.14286 2.14286 2.5 2.14286 2.85714V17.1429C2.14286 17.5446 2.45536 17.8571 2.85714 17.8571H17.1429C17.5 17.8571 17.8571 17.5446 17.8571 17.1429V2.85714C17.8571 2.5 17.5 2.14286 17.1429 2.14286ZM2.85714 0H17.1429C18.7054 0 20 1.29464 20 2.85714V17.1429C20 18.75 18.7054 20 17.1429 20H2.85714C1.25 20 0 18.75 0 17.1429V2.85714C0 1.29464 1.25 0 2.85714 0Z" fill="#E0E0E0" />
                                </svg>
                                {selectedLastLoginFilters.includes(option) && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="size-4 bg-[#3b82f6] rounded-sm flex items-center justify-center"><svg className="size-3 text-white" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center h-8">
                              <p className="text-sm text-[#202020] whitespace-nowrap">{option}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-[#f5f5f5] text-left text-sm text-[#646464]">
                    <th className="px-4 py-3 whitespace-nowrap">ID</th>
                    <th className="px-4 py-3 whitespace-nowrap">表示名</th>
                    <th className="px-4 py-3 whitespace-nowrap">氏名</th>
                    <th className="px-4 py-3 whitespace-nowrap">メールアドレス</th>
                    <th className="px-4 py-3 whitespace-nowrap">利用状況</th>
                    <th className="px-4 py-3 whitespace-nowrap">役割</th>
                    <th className="px-4 py-3 whitespace-nowrap">入会日</th>
                    <th className="px-4 py-3 whitespace-nowrap">最終ログイン</th>
                    <th className="px-4 py-3 whitespace-nowrap">スコア</th>
                    <th className="px-4 py-3 whitespace-nowrap">メモ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFans.map((fan, index) => (
                    <tr key={index} className="border-b border-[#e0e0e0] hover:bg-[#f9f9f9] cursor-pointer" onClick={() => handleRowClick(fan)}>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{fan.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <img src={fan.avatar} alt={fan.displayName} className="size-8 rounded-full shrink-0" />
                          <span className="text-sm">{fan.displayName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{fan.fullName}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{fan.email}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {fan.usageStatuses.map((status) => (
                            <div key={status} className={`flex items-center justify-center px-2 py-0.5 rounded-md ${
                              status === '退会予定' ? 'bg-[#feebec]' : 'bg-[#e8e8e8]'
                            }`}>
                              <p className={`text-xs whitespace-nowrap ${
                                status === '退会予定' ? 'text-[#ce2c31]' : 'text-[#202020]'
                              }`}>{status}</p>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap relative" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex gap-2 flex-nowrap">
                            {(selectedRoles[index] || fan.role).map((tag, tagIndex) => (
                              <div key={tagIndex} className="relative bg-[#8d8d8d] flex items-center justify-center px-3 py-1 rounded-full shrink-0 h-7">
                                <div className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-full" />
                                <p className="text-sm text-white whitespace-nowrap relative">{tag}</p>
                              </div>
                            ))}
                          </div>
                          <button
                            data-role-row
                            onClick={() => toggleRoleExpansion(index)}
                            className="bg-[#bbb] flex items-center justify-center rounded-full shrink-0 size-6 hover:bg-[#999] transition-colors"
                          >
                            <ChevronDown className="size-4 text-white" />
                          </button>
                        </div>
                        {expandedRoles[index] && (
                          <div data-role-row className={`absolute left-4 ${index >= filteredFans.length - 3 ? 'bottom-full mb-1' : 'top-full mt-1'} bg-white border border-[#e0e0e0] rounded-lg shadow-lg p-3 z-10 min-w-[200px]`}>
                            <p className="text-xs text-[#646464] mb-2">役割を選択</p>
                            <div className="flex flex-col gap-2">
                              {availableRoles.map((role) => {
                                const disabled = displayPattern === 'service-only' && role === '公式';
                                return (
                                  <label key={role} className={`flex items-center gap-2 p-2 rounded ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-[#f5f5f5]'}`}>
                                    <input
                                      type="checkbox"
                                      checked={(selectedRoles[index] || fan.role).includes(role)}
                                      onChange={() => toggleRole(index, role)}
                                      disabled={disabled}
                                      className="size-4"
                                    />
                                    <span className="text-sm">{role}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{displayPattern === 'service-only' ? '-' : fan.membershipFee}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{fan.lastLogin}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{fan.score || '-'}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap relative" onClick={(e) => e.stopPropagation()}>
                        <div
                          onClick={() => openMemoEdit(index)}
                          className="cursor-pointer hover:bg-[#f5f5f5] px-2 py-1 rounded flex items-center gap-1"
                        >
                          <span className="overflow-hidden text-ellipsis max-w-[200px]">{memoValues[index] || fan.memo}</span>
                          <div className="shrink-0 p-1">
                            <div className="size-4">
                              <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.977 15.9839">
                                <path d="M1.13594 11.2422C1.26094 10.8047 1.51094 10.3984 1.82344 10.0859L11.3234 0.585938C12.1047 -0.195312 13.3859 -0.195312 14.1672 0.585938L15.3859 1.80469C15.4797 1.89844 15.5734 2.02344 15.6359 2.11719C16.1672 2.89844 16.0734 3.96094 15.3859 4.64844L5.88594 14.1484C5.85469 14.1797 5.79219 14.2109 5.76094 14.2734C5.44844 14.5234 5.10469 14.7109 4.72969 14.8359L2.29219 15.5547L0.948438 15.9609C0.698438 16.0234 0.417187 15.9609 0.229687 15.7422C0.0109375 15.5547 -0.0515625 15.2734 0.0421875 15.0234L0.417188 13.6797L1.13594 11.2422ZM2.57344 11.6797L2.35469 12.3984L1.85469 14.1172L3.57344 13.6172L4.29219 13.3984C4.51094 13.3359 4.66719 13.2422 4.82344 13.0859L11.9797 5.92969L10.0422 3.99219L2.88594 11.1484C2.85469 11.1484 2.85469 11.1797 2.82344 11.2109C2.69844 11.3359 2.63594 11.4922 2.57344 11.6797Z" fill="#202020" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-[#e0e0e0] flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(1)}
                className="px-3 py-1 bg-[#151515] text-white rounded text-sm hover:bg-[#2d2d2d]"
              >
                1
              </button>
              <button
                onClick={() => setCurrentPage(2)}
                className="px-3 py-1 border border-[#e0e0e0] rounded text-sm hover:bg-[#f5f5f5]"
              >
                2
              </button>
              <button className="px-3 py-1 border border-[#e0e0e0] rounded text-sm hover:bg-[#f5f5f5]">
                ...
              </button>
              <button className="px-3 py-1 border border-[#e0e0e0] rounded text-sm hover:bg-[#f5f5f5]">
                12
              </button>
              <button className="px-3 py-1 border border-[#e0e0e0] rounded text-sm hover:bg-[#f5f5f5]">
                &gt;
              </button>
            </div>
          </div>
        </main>
      </div>

      {editingMemo !== null && (
        <div className="fixed inset-0 z-50" onClick={cancelMemoEdit}>
          <div
            className="absolute bg-white rounded-lg shadow-xl w-[400px]"
            style={{ top: '50%', right: '24px', transform: 'translateY(-50%)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#e0e0e0]">
              <div>
                <h3 className="text-lg">{filteredFans[editingMemo]?.displayName}のメモ</h3>
                <p className="text-xs text-[#646464]">memo</p>
              </div>
              <Edit2 className="size-5 text-[#646464]" />
            </div>
            <div className="px-6 py-4">
              <label className="block text-sm mb-2">メモ</label>
              <textarea
                value={tempMemoValue}
                onChange={(e) => setTempMemoValue(e.target.value)}
                placeholder="メモを記入"
                maxLength={300}
                className="w-full h-32 px-3 py-2 border border-[#e0e0e0] rounded focus:outline-none focus:border-[#3d3d3d] resize-none"
              />
              <div className="text-right text-sm text-[#646464] mt-1">
                {tempMemoValue.length}/300
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4">
              <button onClick={cancelMemoEdit} className="flex-1 px-4 py-2 border border-[#e0e0e0] rounded hover:bg-[#f5f5f5]">
                キャンセル
              </button>
              <button onClick={saveMemo} className="flex-1 px-4 py-2 bg-[#151515] text-white rounded hover:bg-[#2d2d2d]">
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-[480px] px-8 py-8">
            <h2 className="text-xl font-bold mb-2">コミュニティに招待する</h2>
            <p className="text-sm text-[#646464] mb-6">登録したメールアドレス宛に招待メールが届きます。</p>

            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1">
                <label className="text-sm font-medium">メールアドレス</label>
                <span className="text-xs text-white bg-[#b00020] px-2 py-0.5 rounded">必須</span>
              </div>
              <p className="text-xs text-[#8d8d8d] mb-2">招待する方のメールアドレスを入力してください</p>
              <input
                type="email"
                placeholder="fants@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full border border-[#d9d9d9] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#3b82f6]"
              />
            </div>

            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1">
                <label className="text-sm font-medium">役割</label>
                <span className="text-xs text-white bg-[#b00020] px-2 py-0.5 rounded">必須</span>
              </div>
              <p className="text-xs text-[#8d8d8d] mb-2">役割を選択してください</p>
              <div className="relative">
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full border border-[#d9d9d9] rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:border-[#3b82f6] bg-white"
                >
                  <option value="">選択してください</option>
                  <option value="管理者">管理者</option>
                  <option value="会員">会員</option>
                  {displayPattern !== 'service-only' && <option value="公式">公式</option>}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#646464] pointer-events-none" />
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center gap-2 mb-1">
                <label className="text-sm font-medium">入会時に参加するグループ</label>
                <span className="text-xs text-[#646464] border border-[#d9d9d9] px-2 py-0.5 rounded">任意</span>
              </div>
              <p className="text-xs text-[#8d8d8d] mb-2">グループを選択してください</p>
              <div className="relative">
                <select
                  value={inviteGroup}
                  onChange={(e) => setInviteGroup(e.target.value)}
                  className="w-full border border-[#d9d9d9] rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:border-[#3b82f6] bg-white"
                >
                  <option value="">選択してください</option>
                  <option value="グループA">グループA</option>
                  <option value="グループB">グループB</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#646464] pointer-events-none" />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowInviteModal(false)}
                className="flex-1 py-3 border border-[#d9d9d9] rounded-lg text-sm font-medium hover:bg-[#f5f5f5]"
              >キャンセル</button>
              <button
                disabled={!inviteEmail || !inviteRole}
                onClick={() => { setShowInviteModal(false); setShowInviteToast(true); }}
                className={`flex-1 py-3 rounded-lg text-sm font-medium ${inviteEmail && inviteRole ? 'bg-[#151515] text-white hover:bg-[#2d2d2d]' : 'bg-[#d9d9d9] text-[#8d8d8d] cursor-not-allowed'}`}
              >招待</button>
            </div>
          </div>
        </div>
      )}

      {showInviteToast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-2">
          <div className="bg-[#00be71] flex gap-2 items-center p-3 rounded-lg shadow-[0px_2px_8px_1px_rgba(0,0,0,0.15)]">
            <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-white text-sm">招待メールを送信しました</p>
            <button onClick={() => setShowInviteToast(false)} className="ml-2">
              <X className="size-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
