import type { ReactNode } from 'react';
import { Wifi, Signal, BatteryFull, ChevronLeft } from 'lucide-react';

interface AndroidFrameProps {
  children: ReactNode;
  statusBarTheme?: 'light' | 'dark';
  statusBarBg?: string;
  scale?: number;
  variant?: 'hardware' | 'flat' | 'wireframe';
  interactive?: boolean;
  onSystemBack?: () => void;
  onSystemHome?: () => void;
  className?: string;
  timeText?: string;
}

export const PHONE_WIDTH = 360;
export const PHONE_HEIGHT = 760;

/**
 * Realistic Android Material 3 / Pixel smartphone frame.
 * Supports clean exact scaling for multi-screen galleries and staged mockups
 * without collapsing inner typography or layout geometry.
 */
export function AndroidFrame({
  children,
  statusBarTheme = 'dark',
  statusBarBg,
  scale = 1,
  variant = 'hardware',
  interactive = true,
  onSystemBack,
  onSystemHome,
  className = '',
  timeText = '9:41',
}: AndroidFrameProps) {
  const bezelPad = variant === 'hardware' ? 11 : 0;
  const outerW = PHONE_WIDTH + bezelPad * 2;
  const outerH = PHONE_HEIGHT + bezelPad * 2;

  const isLightStatus = statusBarTheme === 'light' && variant !== 'wireframe';

  return (
    <div
      className={`relative shrink-0 select-none ${className}`}
      style={{
        width: `${Math.round(outerW * scale)}px`,
        height: `${Math.round(outerH * scale)}px`,
      }}
    >
      <div
        className="origin-top-left relative"
        style={{
          width: `${outerW}px`,
          height: `${outerH}px`,
          transform: `scale(${scale})`,
        }}
      >
        {/* Hardware side buttons */}
        {variant === 'hardware' && (
          <>
            <div
              aria-hidden="true"
              className="absolute -right-[3px] top-[156px] w-[3px] h-[54px] rounded-r-sm bg-[#27312C]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-[3px] top-[232px] w-[3px] h-[90px] rounded-r-sm bg-[#27312C]"
            />
          </>
        )}

        {/* Chassis */}
        <div
          className={`relative w-full h-full overflow-hidden ${
            variant === 'hardware'
              ? 'rounded-[46px] bg-[#141A17] p-[11px] shadow-[0_26px_60px_-18px_rgba(12,32,22,0.34),0_2px_10px_rgba(12,32,22,0.12)] ring-1 ring-[#314038]'
              : variant === 'wireframe'
                ? 'rounded-[32px] bg-[#FAFBF9] border-2 border-[#2C4035] shadow-[4px_4px_0px_#DCE5DF]'
                : 'rounded-[34px] bg-white border border-[#DCE5DF] shadow-[0_14px_34px_-14px_rgba(12,32,22,0.18)]'
          }`}
        >
          {/* Screen surface */}
          <div
            className={`relative w-full h-full flex flex-col overflow-hidden ${
              variant === 'hardware' ? 'rounded-[36px]' : variant === 'wireframe' ? 'rounded-[30px]' : 'rounded-[33px]'
            } ${variant === 'wireframe' ? 'bg-[#FAFBF9]' : 'bg-white'}`}
          >
            {/* Android Status Bar */}
            <div
              className={`relative z-30 h-[34px] px-6 flex items-center justify-between text-[11px] font-medium shrink-0 transition-colors ${
                variant === 'wireframe'
                  ? 'bg-[#F0F3F1] text-[#2C4035] border-b border-dashed border-[#94A39B]'
                  : isLightStatus
                    ? 'bg-[#0F6E42] text-white'
                    : 'bg-white text-[#102018]'
              }`}
              style={variant !== 'wireframe' && statusBarBg ? { backgroundColor: statusBarBg } : undefined}
            >
              <span className="tabular-nums font-semibold tracking-tight">{timeText}</span>

              {/* Punch-hole front camera */}
              {variant === 'hardware' && (
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 top-[9px] w-[14px] h-[14px] rounded-full bg-[#0C100E] ring-1 ring-black/40 flex items-center justify-center"
                >
                  <div className="w-[5px] h-[5px] rounded-full bg-[#1C2D27]" />
                </div>
              )}
              {variant === 'wireframe' && (
                <span className="font-mono text-[9px] text-[#55695E]">ANDROID · 360dp</span>
              )}

              <div className="flex items-center gap-1.5">
                <span className="text-[9.5px] font-semibold">5G</span>
                <Signal className="w-3 h-3" strokeWidth={2.3} />
                <Wifi className="w-3 h-3" strokeWidth={2.3} />
                <BatteryFull className="w-3.5 h-3.5" strokeWidth={2.2} />
              </div>
            </div>

            {/* Active App Content Area */}
            <div
              className={`relative flex-1 min-h-0 flex flex-col overflow-hidden ${
                interactive ? '' : 'pointer-events-none'
              }`}
            >
              {children}
            </div>

            {/* Android Gesture Navigation Bar */}
            <div
              className={`relative z-30 h-[22px] px-6 flex items-center justify-between shrink-0 ${
                variant === 'wireframe'
                  ? 'bg-[#F0F3F1] border-t border-dashed border-[#94A39B]'
                  : isLightStatus && !statusBarBg
                    ? 'bg-[#094A2C]'
                    : 'bg-white'
              }`}
            >
              {interactive && onSystemBack ? (
                <button
                  type="button"
                  onClick={onSystemBack}
                  title="Android Back"
                  className={`p-0.5 rounded transition-opacity hover:opacity-100 opacity-50 cursor-pointer ${
                    isLightStatus && !statusBarBg ? 'text-white' : 'text-[#55695E]'
                  }`}
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
              ) : (
                <span className="w-3" />
              )}

              {interactive && onSystemHome ? (
                <button
                  type="button"
                  onClick={onSystemHome}
                  title="Go to Home Dashboard"
                  className="py-1.5 px-4 cursor-pointer group"
                >
                  <span
                    className={`block w-[108px] h-[4px] rounded-full transition-colors ${
                      variant === 'wireframe'
                        ? 'bg-[#55695E]'
                        : isLightStatus && !statusBarBg
                          ? 'bg-white/60 group-hover:bg-white'
                          : 'bg-[#102018]/25 group-hover:bg-[#30683E]'
                    }`}
                  />
                </button>
              ) : (
                <span
                  className={`block w-[108px] h-[4px] rounded-full ${
                    variant === 'wireframe'
                      ? 'bg-[#55695E]'
                      : isLightStatus && !statusBarBg
                        ? 'bg-white/55'
                        : 'bg-[#102018]/20'
                  }`}
                />
              )}

              <span className="w-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
