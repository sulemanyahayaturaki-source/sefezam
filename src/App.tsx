import { useCallback, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Layers,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react';
import { AndroidFrame } from './components/AndroidFrame';
import { FigmaBoardView } from './components/FigmaBoardView';
import {
  FIGMA_FRAMES,
  FIGMA_FRAME_MAP,
  FigmaScreens,
  type FigmaFrameId,
} from './components/FigmaScreens';

type AppView = 'prototype' | 'board' | 'compare' | 'mobile';

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'prototype', label: 'Prototype' },
  { id: 'board', label: 'All 11 Screens' },
  { id: 'compare', label: 'Reference' },
  { id: 'mobile', label: 'Phone Only' },
];

export default function App() {
  const [view, setView] = useState<AppView>('prototype');
  const [history, setHistory] = useState<FigmaFrameId[]>(['frame-153']);
  const [userName, setUserName] = useState('Suleman');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentFrame = history[history.length - 1];
  const currentMeta = FIGMA_FRAME_MAP[currentFrame];
  const currentIndex = useMemo(
    () => FIGMA_FRAMES.findIndex((f) => f.id === currentFrame),
    [currentFrame]
  );

  const navigate = useCallback((to: FigmaFrameId) => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === to) return prev;
      return [...prev.slice(-24), to];
    });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const startOnboarding = useCallback(() => {
    setHistory(['frame-5']);
    setView((prev) => (prev === 'mobile' ? 'mobile' : 'prototype'));
    setMobileMenuOpen(false);
  }, []);

  const openFrameFromBoard = useCallback((id: FigmaFrameId) => {
    setHistory([id]);
    setView('prototype');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const stepPrev = () => {
    const idx = (currentIndex - 1 + FIGMA_FRAMES.length) % FIGMA_FRAMES.length;
    navigate(FIGMA_FRAMES[idx].id);
  };

  const stepNext = () => {
    const idx = (currentIndex + 1) % FIGMA_FRAMES.length;
    navigate(FIGMA_FRAMES[idx].id);
  };

  const row1Frames = FIGMA_FRAMES.filter((f) => f.row === 1);
  const row2Frames = FIGMA_FRAMES.filter((f) => f.row === 2);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8F6] text-[#102418]">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#DCE5DF]">
        <div className="max-w-[1420px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('prototype')}
            className="text-xl font-bold tracking-tight text-[#05432B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            SafeZam
          </button>

          <nav aria-label="Workspace views" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#30683E] font-semibold' : 'text-[#55695E] hover:text-[#102418]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#30683E]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={startOnboarding}
              className="px-4 py-2 rounded-full bg-[#30683E] hover:bg-[#255331] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Onboarding
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 rounded-xl border border-[#DCE5DF] flex items-center justify-center text-[#102418] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#DCE5DF] px-4 py-3 flex flex-wrap gap-2 shadow-lg">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                  view === item.id ? 'bg-[#30683E] text-white' : 'bg-[#F5F8F6] text-[#2C4035]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        {/* ==================== VIEW 1: INTERACTIVE PROTOTYPE ==================== */}
        {view === 'prototype' && (
          <div className="flex-1 bg-[#556A84]">
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-9">
              <div className="grid grid-cols-1 lg:grid-cols-[276px_1fr] gap-7 items-start">
                {/* Left Sidebar: Exact 11 Figma Frames */}
                <aside className="bg-white rounded-2xl p-4 shadow-[0_12px_30px_rgba(12,24,38,0.18)] order-2 lg:order-1">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E8EFEA]">
                    <span className="text-xs font-semibold text-[#102418] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#30683E]" />
                      Figma Frames
                    </span>
                    <span className="font-mono text-[11px] text-[#55695E] tabular-nums">
                      {currentIndex + 1} / {FIGMA_FRAMES.length}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[11px] font-medium text-[#6C7E73] px-2 mb-1.5">
                        Onboarding &amp; Auth
                      </p>
                      <ul className="space-y-0.5">
                        {row1Frames.map((item) => {
                          const active = item.id === currentFrame;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => navigate(item.id)}
                                className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#D9FFE4] text-[#0F2C18] font-semibold'
                                    : 'text-[#2C4035] hover:bg-[#F3F7F4]'
                                }`}
                              >
                                <span className="truncate">{item.label}</span>
                                <span className="font-mono text-[9.5px] text-[#55695E] shrink-0">
                                  {item.frameName.replace('Frame ', 'F')}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div>
                      <p className="text-[11px] font-medium text-[#6C7E73] px-2 mb-1.5">
                        Core App Screens
                      </p>
                      <ul className="space-y-0.5">
                        {row2Frames.map((item) => {
                          const active = item.id === currentFrame;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => navigate(item.id)}
                                className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#D9FFE4] text-[#0F2C18] font-semibold'
                                    : 'text-[#2C4035] hover:bg-[#F3F7F4]'
                                }`}
                              >
                                <span className="truncate">{item.label}</span>
                                <span className="font-mono text-[9.5px] text-[#55695E] shrink-0">
                                  {item.frameName.replace('Frame ', 'F')}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </aside>

                {/* Center Stage: Live Android Device */}
                <section className="order-1 lg:order-2 flex flex-col items-center">
                  <div className="text-center mb-4">
                    <p className="font-mono text-[11px] text-[#CFE0F2]">
                      {currentMeta.frameName} · 360 × 760 dp
                    </p>
                    <h1 className="text-lg sm:text-xl font-bold text-white leading-tight mt-0.5">
                      {currentMeta.label}
                    </h1>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-7">
                    <button
                      type="button"
                      onClick={stepPrev}
                      aria-label="Previous screen"
                      className="hidden sm:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <AndroidFrame
                      statusBarTheme={currentMeta.darkHeader ? 'light' : 'dark'}
                      statusBarBg={currentMeta.darkHeader ? '#395841' : '#FFFFFF'}
                      variant="hardware"
                      scale={1}
                      interactive
                      onSystemBack={goBack}
                      onSystemHome={() => navigate('frame-153')}
                    >
                      <FigmaScreens
                        frame={currentFrame}
                        navigate={navigate}
                        userName={userName}
                        onUpdateUserName={setUserName}
                      />
                    </AndroidFrame>

                    <button
                      type="button"
                      onClick={stepNext}
                      aria-label="Next screen"
                      className="hidden sm:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Quick controls below phone */}
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={goBack}
                      disabled={history.length <= 1}
                      className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 disabled:opacity-40 text-white flex items-center gap-1 cursor-pointer disabled:cursor-default whitespace-nowrap"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={startOnboarding}
                      className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restart (Frame 5)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('frame-153')}
                      className="px-3.5 py-1.5 rounded-full bg-white text-[#102418] font-semibold hover:bg-[#E7F8EC] cursor-pointer whitespace-nowrap"
                    >
                      Home (Frame 153)
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('board')}
                      className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer whitespace-nowrap"
                    >
                      View All 11 Frames
                    </button>
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}

        {/* ==================== VIEW 2: EXACT 2-ROW FIGMA BOARD ==================== */}
        {view === 'board' && (
          <FigmaBoardView
            activeFrame={currentFrame}
            userName={userName}
            onSelectFrame={openFrameFromBoard}
          />
        )}

        {/* ==================== VIEW 3: ORIGINAL FIGMA REFERENCE ==================== */}
        {view === 'compare' && (
          <div className="flex-1 bg-[#556A84] px-4 sm:px-6 lg:px-10 py-8 text-white">
            <div className="max-w-[1380px] mx-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-[#CFE0F2]">Original Design Handoff</p>
                  <h1 className="text-xl sm:text-2xl font-bold mt-0.5">
                    Attached Figma Screenshot Reference
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setView('board')}
                  className="px-4 py-2 rounded-full bg-white text-[#102418] text-xs font-semibold hover:bg-[#E7F8EC] cursor-pointer self-start sm:self-auto"
                >
                  Switch to Live 11-Frame Board
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#1E1E1E]">
                <img
                  src="/assets/aistudio/Screenshot_2026-12-07_145529_7c3d2ea9.png"
                  alt="Original SafeZam Figma design screenshot"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== VIEW 4: CLEAN PHONE-ONLY APP MODE ==================== */}
        {view === 'mobile' && (
          <div className="flex-1 bg-[#EAEFEF] flex items-center justify-center sm:py-6">
            <div className="w-full sm:w-[375px] h-[calc(100vh-64px)] sm:h-[760px] bg-white sm:rounded-[34px] sm:shadow-2xl sm:border sm:border-[#D3DDD6] flex flex-col overflow-hidden">
              <FigmaScreens
                frame={currentFrame}
                navigate={navigate}
                userName={userName}
                onUpdateUserName={setUserName}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
