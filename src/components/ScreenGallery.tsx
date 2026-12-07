import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SCREENS } from '../data/safezamData';
import type { FidelityMode, SafeZamUser, ScreenGroup, ScreenId } from '../types/safezam';
import { AndroidFrame } from './AndroidFrame';
import { MobileScreensHiFi } from './MobileScreensHiFi';
import { MobileScreensWireframe } from './MobileScreensWireframe';

interface ScreenGalleryProps {
  mode: FidelityMode;
  user: SafeZamUser;
  bookmarkedIds: string[];
  completedHabits: string[];
  onOpenScreen: (id: ScreenId, mode: FidelityMode) => void;
}

const noop = () => {};

const GROUPS: ('All' | ScreenGroup)[] = [
  'All',
  'Entry',
  'Authentication',
  'Core App',
  'Care & Info',
];

export function ScreenGallery({
  mode,
  user,
  bookmarkedIds,
  completedHabits,
  onOpenScreen,
}: ScreenGalleryProps) {
  const [group, setGroup] = useState<'All' | ScreenGroup>('All');
  const isWire = mode === 'wireframe';

  const items = useMemo(
    () => (group === 'All' ? SCREENS : SCREENS.filter((s) => s.group === group)),
    [group]
  );

  return (
    <div className={`min-h-[calc(100vh-65px)] ${isWire ? 'studio-grid-bg' : 'bg-[#F5F8F6]'}`}>
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header & Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DCE5DF]">
          <div>
            <p className="text-xs font-medium text-[#0F6E42]">
              {isWire
                ? 'Blueprint Deliverables · 360 × 760 dp Android Grid'
                : 'Complete Interface Set · Android Material 3'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#102018] tracking-tight mt-1 text-balance">
              {isWire ? 'Low-Fidelity Wireframes (14 Screens)' : 'High-Fidelity UI Designs (14 Screens)'}
            </h1>
            <p className="text-sm text-[#55695E] mt-1.5 max-w-2xl">
              {isWire
                ? 'Structural layout blueprints establishing hierarchy, 44dp minimum touch targets, bottom navigation anchors, and content pacing prior to visual styling.'
                : 'Every SafeZam screen rendered in crisp green-and-white visual harmony with Poppins typography and Zamfara State content. Select any screen to test it live.'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-white border border-[#DCE5DF] rounded-xl overflow-x-auto max-w-full">
            {GROUPS.map((g) => {
              const count = g === 'All' ? SCREENS.length : SCREENS.filter((s) => s.group === g).length;
              const active = group === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'bg-[#0F6E42] text-white' : 'text-[#55695E] hover:text-[#102018]'
                  }`}
                >
                  {g} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-column Android screen board */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10 mt-8">
          {items.map((meta) => (
            <article key={meta.id} className="flex flex-col items-center group">
              <button
                type="button"
                onClick={() => onOpenScreen(meta.id, mode)}
                className="cursor-pointer transition-transform duration-200 group-hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E42] rounded-[30px]"
                aria-label={`Open ${meta.title} in ${isWire ? 'wireframe' : 'high-fidelity'} prototype`}
              >
                <AndroidFrame
                  statusBarTheme={meta.statusBarTheme}
                  scale={0.68}
                  variant={isWire ? 'wireframe' : 'flat'}
                  interactive={false}
                >
                  {isWire ? (
                    <MobileScreensWireframe screen={meta.id} navigate={noop} goBack={noop} />
                  ) : (
                    <MobileScreensHiFi
                      screen={meta.id}
                      navigate={noop}
                      goBack={noop}
                      user={user}
                      setUser={noop}
                      bookmarkedIds={bookmarkedIds}
                      toggleBookmark={noop}
                      completedHabits={completedHabits}
                      toggleHabit={noop}
                      staticPreview
                    />
                  )}
                </AndroidFrame>
              </button>

              {/* Clean unboxed editorial caption */}
              <div className="w-[245px] mt-3.5 px-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#0F6E42] tabular-nums">
                    {meta.code} · {meta.group}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenScreen(meta.id, mode)}
                    className="text-[11px] font-medium text-[#55695E] group-hover:text-[#0F6E42] flex items-center gap-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Test</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <h2 className="text-sm font-semibold text-[#102018] mt-0.5 leading-snug">
                  {meta.title}
                </h2>
                <p className="text-xs text-[#55695E] mt-1 line-clamp-2 leading-relaxed">
                  {meta.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
