import { FIGMA_FRAMES, FigmaScreens, type FigmaFrameId } from './FigmaScreens';
import { PHONE_HEIGHT, PHONE_WIDTH } from './AndroidFrame';

interface FigmaBoardViewProps {
  activeFrame: FigmaFrameId;
  userName: string;
  onSelectFrame: (id: FigmaFrameId) => void;
}

const noop = () => {};

/**
 * Displays all 11 SafeZam frames arranged in the exact 2-row Figma canvas layout
 * on the matching #556A84 page background from the user's Figma screenshot.
 * Row 1: Frame 5, Frame 6, Frame 8, Frame 18, Frame 24, Frame 31
 * Row 2: Frame 153, Frame 152, Frame 151, Frame 150, Frame 149
 */
export function FigmaBoardView({
  activeFrame,
  userName,
  onSelectFrame,
}: FigmaBoardViewProps) {
  const row1 = FIGMA_FRAMES.filter((f) => f.row === 1);
  const row2 = FIGMA_FRAMES.filter((f) => f.row === 2);
  const scale = 0.56;
  const scaledW = Math.round(PHONE_WIDTH * scale);
  const scaledH = Math.round((PHONE_HEIGHT - 56) * scale);

  const renderTile = (meta: (typeof FIGMA_FRAMES)[number]) => {
    const isSelected = activeFrame === meta.id;
    return (
      <div key={meta.id} className="flex flex-col shrink-0">
        <div className="flex items-center justify-between mb-1.5 px-0.5">
          <span
            className={`text-[11px] font-medium ${
              isSelected ? 'text-[#8EC8FF]' : 'text-[#CBD7E6]'
            }`}
          >
            {meta.frameName}
          </span>
          <span className="text-[10px] text-[#AEC0D4]">{meta.shortLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectFrame(meta.id)}
          title={`Open ${meta.frameName} (${meta.label}) in interactive prototype`}
          className={`relative rounded-[14px] overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-1 text-left ${
            isSelected
              ? 'ring-2 ring-[#2C95FF] shadow-[0_14px_30px_rgba(12,24,38,0.4)]'
              : 'ring-1 ring-white/15 shadow-[0_10px_24px_rgba(12,24,38,0.3)] hover:ring-white/50'
          }`}
          style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
        >
          <div
            className="origin-top-left pointer-events-none flex flex-col bg-white"
            style={{
              width: `${PHONE_WIDTH}px`,
              height: `${PHONE_HEIGHT - 56}px`,
              transform: `scale(${scale})`,
            }}
          >
            <FigmaScreens
              frame={meta.id}
              navigate={noop}
              userName={userName}
              staticPreview
            />
          </div>
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#556A84] text-white px-4 sm:px-6 lg:px-10 py-8 overflow-x-auto">
      <div className="max-w-[1420px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-medium text-[#CFE0F2]">
              Page 1 · Exact 2-Row Canvas Layout
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5">
              SafeZam Figma Screens (11 Frames)
            </h1>
          </div>
          <p className="text-xs text-[#D6E3F0]">
            Click any frame to interact with it inside the phone preview
          </p>
        </div>

        {/* Row 1: 6 Onboarding & Auth Frames */}
        <div className="flex flex-wrap xl:flex-nowrap gap-5 justify-start mb-10">
          {row1.map(renderTile)}
        </div>

        {/* Row 2: 5 Core App Frames */}
        <div className="flex flex-wrap xl:flex-nowrap gap-5 justify-start">
          {row2.map(renderTile)}
        </div>
      </div>
    </div>
  );
}
