import { BrowserRouter, Routes, Route } from 'react-router';
import FanList from './components/FanList';
import FanDetail from './components/FanDetail';
import { PatternProvider, usePattern, PATTERNS } from './context/PatternContext';

function PatternBar() {
  const { displayPattern, setDisplayPattern } = usePattern();
  return (
    <div className="bg-[#f0e9ff] border-b border-[#d3b8ff] px-4 py-2 flex items-center gap-3 shrink-0">
      <span className="text-xs font-medium text-[#6b21a8] shrink-0">テストパターン</span>
      <div className="flex gap-1 flex-wrap">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            onClick={() => setDisplayPattern(p.id)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              displayPattern === p.id
                ? 'bg-[#7c3aed] text-white border-[#7c3aed]'
                : 'bg-white text-[#6b21a8] border-[#d3b8ff] hover:bg-[#f5f0ff]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PatternProvider>
      <div className="flex flex-col h-screen">
        <PatternBar />
        <div className="flex-1 overflow-hidden">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<FanList />} />
              <Route path="/fan/:id" element={<FanDetail />} />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </PatternProvider>
  );
}
