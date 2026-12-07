import { SCREENS } from '../data/safezamData';
import type { ScreenId } from '../types/safezam';
import { SafeZamLogo } from './SafeZamLogo';

interface WireframeScreenProps {
  screen: ScreenId;
  navigate: (to: ScreenId) => void;
  goBack: () => void;
}

function WBox({
  label,
  className = '',
  crossed = false,
  dashed = false,
  onClick,
}: {
  label?: string;
  className?: string;
  crossed?: boolean;
  dashed?: boolean;
  onClick?: () => void;
}) {
  const base = `relative rounded-lg border ${
    dashed ? 'border-dashed border-[#6C7E74]' : 'border-[#33463C]'
  } ${crossed ? 'wireframe-cross bg-[#EEF2EF]' : 'bg-white'} flex items-center justify-center text-center ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${base} hover:bg-[#E4ECE7] transition-colors cursor-pointer`}
      >
        {label && (
          <span className="font-mono text-[9.5px] font-medium text-[#1F3027] bg-white/90 px-1.5 py-0.5 rounded">
            {label}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className={base}>
      {label && (
        <span className="font-mono text-[9px] font-medium text-[#2C4035] bg-[#FAFBF9]/90 px-1.5 py-0.5 rounded">
          {label}
        </span>
      )}
    </div>
  );
}

function WLine({ w = 'w-full', h = 'h-2', dark = false }: { w?: string; h?: string; dark?: boolean }) {
  return <div className={`${w} ${h} rounded-xs ${dark ? 'bg-[#33463C]' : 'bg-[#C4D0C9]'}`} />;
}

function WBottomNav({ active, navigate }: { active: ScreenId; navigate: (to: ScreenId) => void }) {
  const tabs: { id: ScreenId; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'learn', label: 'LEARN' },
    { id: 'prevention', label: 'TIPS' },
    { id: 'support', label: 'HELP' },
    { id: 'nav-map', label: 'MAP' },
  ];
  const mapped: ScreenId =
    active === 'risks' ? 'learn' : active === 'resources' ? 'support' : active;

  return (
    <div className="h-[62px] border-t-2 border-[#33463C] bg-[#F0F3F1] grid grid-cols-5 items-center px-1 shrink-0">
      {tabs.map((t) => {
        const isActive = mapped === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => navigate(t.id)}
            className="flex flex-col items-center justify-center gap-1 py-1.5 cursor-pointer hover:bg-[#E3EAE6] rounded"
          >
            <span
              className={`w-6 h-4 rounded-sm border ${
                isActive ? 'bg-[#33463C] border-[#33463C]' : 'bg-white border-[#6C7E74]'
              }`}
            />
            <span className={`font-mono text-[8px] ${isActive ? 'font-semibold text-[#102018]' : 'text-[#55695E]'}`}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Low-Fidelity Wireframe renderers for all 14 SafeZam Android screens.
 * Designed as clickable UX blueprint screens using monochrome architectural lines,
 * crossed image placeholders, and Android dp annotations.
 */
export function MobileScreensWireframe({ screen, navigate, goBack }: WireframeScreenProps) {
  if (screen === 'splash') {
    return (
      <div className="flex-1 flex flex-col justify-between bg-[#FAFBF9] px-7 py-10">
        <div className="text-center font-mono text-[9.5px] text-[#55695E]">
          [LABEL: ZAMFARA STATE · NIGERIA]
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="w-[100px] h-[100px] rounded-2xl border-2 border-dashed border-[#33463C] bg-[#EEF2EF] flex items-center justify-center">
            <SafeZamLogo size={58} variant="wireframe" />
          </div>
          <span className="font-mono text-[10px] text-[#55695E]">LOGO MARK · 104×104dp</span>
          <WLine w="w-36" h="h-5" dark />
          <WLine w="w-48" h="h-2.5" />
          <div className="w-28 h-1.5 border border-[#33463C] rounded-full overflow-hidden mt-3">
            <div className="w-2/3 h-full bg-[#33463C]" />
          </div>
        </div>
        <div className="space-y-2.5">
          <WBox
            label="PRIMARY CTA · CONTINUE (48dp)"
            className="w-full h-[46px] !bg-[#E5EBE7]"
            onClick={() => navigate('onboarding-1')}
          />
          <button
            type="button"
            onClick={() => navigate('login')}
            className="w-full text-center font-mono text-[9.5px] underline text-[#33463C] py-1 cursor-pointer"
          >
            [TEXT LINK: SIGN IN]
          </button>
          <p className="text-center font-mono text-[8.5px] text-[#6C7E74] pt-1">
            FOOTER NOTE: SDG 3 ALIGNMENT
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'onboarding-1' || screen === 'onboarding-2' || screen === 'onboarding-3') {
    const step = screen === 'onboarding-1' ? 1 : screen === 'onboarding-2' ? 2 : 3;
    const next: ScreenId = step === 1 ? 'onboarding-2' : step === 2 ? 'onboarding-3' : 'signup';
    const prev: ScreenId = step === 2 ? 'onboarding-1' : 'onboarding-2';
    const topic = step === 1 ? 'AWARENESS' : step === 2 ? 'PREVENTION' : 'SUPPORT';

    return (
      <div className="flex-1 flex flex-col justify-between bg-[#FAFBF9] px-5 pt-4 pb-6">
        <div className="flex items-center justify-between">
          {step > 1 ? (
            <WBox label="←" className="w-9 h-9" onClick={() => navigate(prev)} />
          ) : (
            <span className="font-mono text-[9.5px] text-[#33463C]">[MINI LOGO]</span>
          )}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="font-mono text-[10px] underline text-[#33463C] cursor-pointer"
          >
            SKIP →
          </button>
        </div>

        <WBox
          crossed
          label={`ILLUSTRATION ${step}/3 · ${topic} (4:3)`}
          className="w-full aspect-[4/3] my-2"
        />

        <div className="flex flex-col items-center gap-2.5 px-3">
          <span className="font-mono text-[9px] text-[#55695E]">KICKER · 0{step} {topic}</span>
          <WLine w="w-56" h="h-4" dark />
          <WLine w="w-40" h="h-4" dark />
          <div className="w-full space-y-1.5 mt-1">
            <WLine w="w-full" h="h-2" />
            <WLine w="w-11/12 mx-auto" h="h-2" />
            <WLine w="w-3/4 mx-auto" h="h-2" />
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <div className="flex justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`h-1.5 rounded-full border border-[#33463C] ${
                  n === step ? 'w-7 bg-[#33463C]' : 'w-2 bg-white'
                }`}
              />
            ))}
          </div>
          <WBox
            label={step === 3 ? 'CTA · CREATE ACCOUNT (48dp)' : 'CTA · NEXT SLIDE (48dp)'}
            className="w-full h-[46px] !bg-[#E5EBE7]"
            onClick={() => navigate(next)}
          />
          {step === 3 && (
            <button
              type="button"
              onClick={() => navigate('login')}
              className="w-full font-mono text-[9.5px] underline text-[#33463C] cursor-pointer"
            >
              [LINK: SIGN IN]
            </button>
          )}
        </div>
      </div>
    );
  }

  if (screen === 'login') {
    return (
      <div className="flex-1 flex flex-col bg-[#FAFBF9] px-5 pt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <WBox label="←" className="w-9 h-9" onClick={() => navigate('onboarding-3')} />
          <span className="font-mono text-[9px] text-[#55695E]">SCREEN 03 · LOGIN</span>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <WBox label="LOGO" className="w-11 h-11" dashed />
          <div className="space-y-1.5 flex-1">
            <WLine w="w-36" h="h-4" dark />
            <WLine w="w-44" h="h-2" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] text-[#33463C]">LABEL: PHONE OR EMAIL</span>
            <WBox label="INPUT FIELD · 46dp" className="w-full h-[44px]" />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between">
              <span className="font-mono text-[9px] text-[#33463C]">LABEL: PASSWORD</span>
              <button
                type="button"
                onClick={() => navigate('forgot-password')}
                className="font-mono text-[9px] underline text-[#33463C] cursor-pointer"
              >
                FORGOT?
              </button>
            </div>
            <WBox label="PASSWORD INPUT + [EYE]" className="w-full h-[44px]" />
          </div>

          <WBox
            label="PRIMARY CTA · SIGN IN (48dp)"
            className="w-full h-[46px] !bg-[#E5EBE7]"
            onClick={() => navigate('home')}
          />

          <div className="flex items-center gap-2 py-2">
            <div className="flex-1 border-t border-dashed border-[#94A39B]" />
            <span className="font-mono text-[8.5px] text-[#6C7E74]">OR</span>
            <div className="flex-1 border-t border-dashed border-[#94A39B]" />
          </div>

          <WBox
            label="SECONDARY · GUEST ACCESS (44dp)"
            dashed
            className="w-full h-[42px]"
            onClick={() => navigate('home')}
          />

          <WBox label="PRIVACY NOTICE BOX" dashed className="w-full h-[54px] !bg-[#F2F5F3]" />
        </div>

        <button
          type="button"
          onClick={() => navigate('signup')}
          className="mt-auto pt-4 font-mono text-[9.5px] underline text-[#33463C] text-center cursor-pointer"
        >
          NEW USER? [CREATE ACCOUNT]
        </button>
      </div>
    );
  }

  if (screen === 'signup') {
    return (
      <div className="flex-1 flex flex-col bg-[#FAFBF9] px-5 pt-4 pb-5 overflow-y-auto phone-scroll">
        <div className="flex items-center justify-between mb-3">
          <WBox label="←" className="w-9 h-9" onClick={() => navigate('login')} />
          <span className="font-mono text-[9px] text-[#55695E]">SCREEN 04 · SIGN UP</span>
        </div>
        <WLine w="w-40" h="h-4" dark />
        <div className="mt-1.5 mb-4">
          <WLine w="w-56" h="h-2" />
        </div>

        <div className="space-y-3">
          <div>
            <span className="font-mono text-[8.5px] text-[#33463C]">FULL NAME / NICKNAME</span>
            <WBox label="TEXT INPUT · 44dp" className="w-full h-[40px] mt-1" />
          </div>
          <div>
            <span className="font-mono text-[8.5px] text-[#33463C]">ROLE SEGMENTED SELECTOR</span>
            <div className="grid grid-cols-3 gap-1.5 mt-1">
              <WBox label="YOUTH" className="h-[34px] !bg-[#E5EBE7]" />
              <WBox label="PARENT" className="h-[34px]" />
              <WBox label="EDUCATOR" className="h-[34px]" />
            </div>
          </div>
          <div>
            <span className="font-mono text-[8.5px] text-[#33463C]">ZAMFARA LGA PICKER (14 LGAs)</span>
            <WBox label="DROPDOWN · GUSAU LGA ▼" className="w-full h-[40px] mt-1" />
          </div>
          <div>
            <span className="font-mono text-[8.5px] text-[#33463C]">PHONE OR EMAIL</span>
            <WBox label="TEXT INPUT · 44dp" className="w-full h-[40px] mt-1" />
          </div>
          <div>
            <span className="font-mono text-[8.5px] text-[#33463C]">PASSWORD + STRENGTH METER</span>
            <WBox label="PASSWORD INPUT · 44dp" className="w-full h-[40px] mt-1" />
            <div className="grid grid-cols-3 gap-1.5 mt-1.5">
              <div className="h-1 bg-[#33463C]" />
              <div className="h-1 bg-[#33463C]" />
              <div className="h-1 bg-[#CBD5CF]" />
            </div>
          </div>
          <WBox
            label="PRIMARY CTA · CREATE ACCOUNT"
            className="w-full h-[46px] !bg-[#E5EBE7] mt-2"
            onClick={() => navigate('home')}
          />
        </div>
        <button
          type="button"
          onClick={() => navigate('login')}
          className="mt-4 font-mono text-[9.5px] underline text-[#33463C] text-center cursor-pointer"
        >
          ALREADY REGISTERED? [SIGN IN]
        </button>
      </div>
    );
  }

  if (screen === 'forgot-password') {
    return (
      <div className="flex-1 flex flex-col bg-[#FAFBF9] px-5 pt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <WBox label="←" className="w-9 h-9" onClick={() => navigate('login')} />
          <span className="font-mono text-[9px] text-[#55695E]">SCREEN 05 · RECOVERY</span>
        </div>
        <WBox label="ICON" dashed className="w-14 h-14 mb-5" />
        <WLine w="w-40" h="h-4" dark />
        <div className="space-y-1.5 mt-2 mb-6">
          <WLine w="w-full" h="h-2" />
          <WLine w="w-4/5" h="h-2" />
        </div>
        <span className="font-mono text-[9px] text-[#33463C] mb-1">RECOVERY CHANNEL</span>
        <WBox label="PHONE / EMAIL INPUT · 46dp" className="w-full h-[44px] mb-4" />
        <span className="font-mono text-[9px] text-[#6C7E74] mb-1">STEP 2 · 4-DIGIT OTP BOXES</span>
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[1, 2, 3, 4].map((d) => (
            <WBox key={d} label={`${d}`} dashed className="h-[46px]" />
          ))}
        </div>
        <WBox
          label="CTA · SEND / VERIFY CODE"
          className="w-full h-[46px] !bg-[#E5EBE7]"
          onClick={() => navigate('login')}
        />
        <button
          type="button"
          onClick={() => navigate('support')}
          className="mt-auto font-mono text-[9px] underline text-[#33463C] text-center cursor-pointer"
        >
          NEED HELP? [OPEN HELPLINES]
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FAFBF9]">
      <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-4 pt-3 pb-4 space-y-3">
        {screen === 'home' && (
          <>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="font-mono text-[8.5px] text-[#55695E]">GREETING + LGA</span>
                <WLine w="w-36" h="h-4" dark />
              </div>
              <WBox label="AV" className="w-9 h-9 !rounded-full" />
            </div>
            <WBox label="🔍 SEARCH BAR · 42dp" className="w-full h-[40px]" />
            <WBox
              crossed
              label="HERO BANNER · ZAMFARA (16:9)"
              className="w-full aspect-[16/9]"
              onClick={() => navigate('prevention')}
            />
            <div className="flex justify-between font-mono text-[8.5px] text-[#33463C]">
              <span>QUICK GRID · 2×2</span>
              <span>VIEW MAP →</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <WBox label="RISKS CARD" className="h-[76px]" onClick={() => navigate('risks')} />
              <WBox label="PREVENTION" className="h-[76px]" onClick={() => navigate('prevention')} />
              <WBox label="RESOURCES" className="h-[76px]" onClick={() => navigate('resources')} />
              <WBox label="SUPPORT" className="h-[76px]" onClick={() => navigate('support')} />
            </div>
            <span className="block font-mono text-[8.5px] text-[#33463C]">
              HORIZONTAL EDU CARDS (SCROLL)
            </span>
            <div className="grid grid-cols-2 gap-2">
              <WBox crossed label="EDU CARD 01" className="h-[92px]" onClick={() => navigate('learn')} />
              <WBox crossed label="EDU CARD 02" className="h-[92px]" onClick={() => navigate('learn')} />
            </div>
            <WBox label="DAILY TIP CARD + [✓]" dashed className="w-full h-[64px]" onClick={() => navigate('prevention')} />
            <WBox label="URGENT SUPPORT CTA · 0800-1020-3040" className="w-full h-[64px] !bg-[#E5EBE7]" onClick={() => navigate('support')} />
          </>
        )}

        {screen === 'learn' && (
          <>
            <span className="font-mono text-[9px] text-[#55695E]">SCREEN 07 · LEARN &amp; EDUCATION</span>
            <WLine w="w-40" h="h-4" dark />
            <div className="flex gap-1.5">
              {['ALL', 'YOUTH', 'PARENTS', 'SAVED'].map((c, i) => (
                <WBox key={c} label={c} className={`px-2 h-7 flex-1 ${i === 0 ? '!bg-[#E5EBE7]' : ''}`} />
              ))}
            </div>
            <WBox label="LINK BANNER → DRUG RISKS" dashed className="w-full h-11" onClick={() => navigate('risks')} />
            <div className="border border-[#33463C] rounded-lg p-2.5 bg-white space-y-2">
              <WBox crossed label="FEATURED IMG (16:10)" className="w-full h-[112px]" />
              <WLine w="w-4/5" h="h-3" dark />
              <WLine w="w-full" h="h-2" />
              <div className="flex justify-between font-mono text-[8.5px] text-[#33463C] pt-1">
                <span>READ LESSON →</span>
                <span>[BMK]</span>
              </div>
            </div>
            {[1, 2, 3].map((n) => (
              <div key={n} className="border border-[#33463C] rounded-lg p-2 bg-white flex gap-2.5 items-center">
                <WBox crossed label={`0${n}`} className="w-14 h-14 shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <WLine w="w-16" h="h-1.5" />
                  <WLine w="w-full" h="h-2.5" dark />
                  <WLine w="w-3/4" h="h-2" />
                </div>
              </div>
            ))}
          </>
        )}

        {screen === 'risks' && (
          <>
            <div className="flex items-center gap-2">
              <WBox label="←" className="w-8 h-8" onClick={goBack} />
              <span className="font-mono text-[9.5px] text-[#33463C]">08 · DRUG ABUSE RISKS</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {['TRAM', 'CODE', 'CANN', 'INHL'].map((s, i) => (
                <WBox key={s} label={s} className={`h-7 ${i === 0 ? '!bg-[#E5EBE7]' : ''}`} />
              ))}
            </div>
            <div className="border border-[#33463C] rounded-lg p-3 bg-white space-y-2.5">
              <div className="flex justify-between font-mono text-[8px] text-[#55695E]">
                <span>SUBSTANCE TYPE</span>
                <span>[!] RISK LEVEL</span>
              </div>
              <WLine w="w-44" h="h-4" dark />
              <WLine w="w-full" h="h-2" />
              <div className="grid grid-cols-4 gap-1 pt-1">
                {['PHYS', 'MIND', 'SCHL', 'SOCL'].map((t, i) => (
                  <WBox key={t} label={t} dashed={i !== 0} className={`h-6 ${i === 0 ? '!bg-[#E5EBE7]' : ''}`} />
                ))}
              </div>
              <div className="space-y-1.5 pt-1">
                <WLine w="w-full" h="h-2" />
                <WLine w="w-11/12" h="h-2" />
                <WLine w="w-5/6" h="h-2" />
              </div>
            </div>
            <WBox label="INTERACTIVE MYTH ↔ FACT TOGGLE CARD" dashed className="w-full h-[86px]" />
            <WBox label="EARLY WARNING SIGNS LIST" className="w-full h-[88px]" />
            <WBox label="SUPPORT CTA → HELP SCREEN" className="w-full h-[54px] !bg-[#E5EBE7]" onClick={() => navigate('support')} />
          </>
        )}

        {screen === 'prevention' && (
          <>
            <span className="font-mono text-[9px] text-[#55695E]">SCREEN 09 · PREVENTION TIPS</span>
            <WLine w="w-36" h="h-4" dark />
            <WBox label="DAILY PLEDGE PROGRESS CARD (%)" className="w-full h-[76px] !bg-[#E5EBE7]" />
            <span className="block font-mono text-[8.5px] text-[#33463C]">REFUSAL SCRIPT CAROUSEL</span>
            <div className="border border-[#33463C] rounded-lg p-3 bg-white space-y-2">
              <span className="font-mono text-[8px] text-[#55695E]">SCENARIO · CAMPUS / GUSAU</span>
              <WLine w="w-full" h="h-2" />
              <div className="border-t border-dashed border-[#94A39B] my-1" />
              <WLine w="w-11/12" h="h-2.5" dark />
              <WLine w="w-3/4" h="h-2" />
              <div className="flex justify-between font-mono text-[8.5px] pt-1">
                <span>← PREV</span>
                <span>NEXT →</span>
              </div>
            </div>
            <span className="block font-mono text-[8.5px] text-[#33463C]">HABIT CHECKLIST (5 ROWS)</span>
            <div className="border border-[#33463C] rounded-lg divide-y divide-dashed divide-[#94A39B] bg-white">
              {[1, 2, 3, 4].map((h) => (
                <div key={h} className="p-2.5 flex items-center gap-2.5">
                  <span className={`w-4 h-4 border border-[#33463C] ${h <= 2 ? 'bg-[#33463C]' : ''}`} />
                  <div className="flex-1 space-y-1">
                    <WLine w="w-3/4" h="h-2.5" dark />
                    <WLine w="w-full" h="h-1.5" />
                  </div>
                </div>
              ))}
            </div>
            <WBox label="LOCAL ZAMFARA CLUBS → RESOURCES" dashed className="w-full h-[54px]" onClick={() => navigate('resources')} />
          </>
        )}

        {screen === 'support' && (
          <>
            <span className="font-mono text-[9px] text-[#55695E]">SCREEN 10 · HELP &amp; SUPPORT</span>
            <WLine w="w-36" h="h-4" dark />
            <WBox label="EMPATHY & PRIVACY REASSURANCE" dashed className="w-full h-[54px] !bg-[#F0F4F2]" />
            {[
              'HELPLINE 01 · NDLEA 0800-1020-3040',
              'HELPLINE 02 · EMERGENCY 112',
              'HELPLINE 03 · ZAMFARA YOUTH DESK',
            ].map((l, i) => (
              <div key={i} className="border border-[#33463C] rounded-lg p-2.5 bg-white flex items-center justify-between gap-2">
                <div className="space-y-1 flex-1">
                  <span className="font-mono text-[8px] text-[#33463C]">{l}</span>
                  <WLine w="w-28" h="h-2" />
                </div>
                <WBox label="CALL" className="w-14 h-8 !bg-[#E5EBE7]" />
              </div>
            ))}
            <WBox label="CTA → ZAMFARA CLINIC DIRECTORY" className="w-full h-[48px]" onClick={() => navigate('resources')} />
            <WBox label="2-MIN PRIVATE SELF-CHECK (4 QS)" dashed className="w-full h-[96px]" />
            <WBox label="ANONYMOUS QUESTION TEXTAREA + SEND" className="w-full h-[84px]" />
          </>
        )}

        {screen === 'resources' && (
          <>
            <div className="flex items-center gap-2">
              <WBox label="←" className="w-8 h-8" onClick={goBack} />
              <span className="font-mono text-[9.5px] text-[#33463C]">11 · ZAMFARA RESOURCES</span>
            </div>
            <WBox label="🔍 SEARCH CLINIC / TOWN" className="w-full h-[36px]" />
            <div className="grid grid-cols-4 gap-1">
              {['ALL', 'GUSAU', 'KAURA', 'MAFARA'].map((l, i) => (
                <WBox key={l} label={l} className={`h-6 ${i === 0 ? '!bg-[#E5EBE7]' : ''}`} />
              ))}
            </div>
            <WBox crossed label="CLINIC HEADER BANNER (16:8)" className="w-full h-[96px]" />
            <div className="flex justify-between font-mono text-[8px] border-b border-[#94A39B] pb-1 text-[#55695E]">
              <span className="text-[#102018] underline">ALL</span>
              <span>HOSPITAL</span>
              <span>COUNSEL</span>
              <span>REHAB</span>
            </div>
            {['FMC GUSAU', 'YARIMAN BAKURA', 'NDLEA ZAMFARA', 'GH KAURA NAMODA'].map((f) => (
              <div key={f} className="border border-[#33463C] rounded-lg p-2.5 bg-white space-y-1.5">
                <div className="flex justify-between font-mono text-[8.5px] text-[#102018]">
                  <span>{f}</span>
                  <span>›</span>
                </div>
                <WLine w="w-4/5" h="h-2" />
                <WLine w="w-1/2" h="h-1.5" />
              </div>
            ))}
          </>
        )}

        {screen === 'nav-map' && (
          <>
            <span className="font-mono text-[9px] text-[#55695E]">SCREEN 12 · NAVIGATION MAP</span>
            <WLine w="w-44" h="h-4" dark />
            {(['Entry', 'Authentication', 'Core App', 'Care & Info'] as const).map((group, idx) => (
              <div key={group} className="space-y-1.5">
                <span className="font-mono text-[8.5px] text-[#33463C]">
                  0{idx + 1}. {group.toUpperCase()}
                </span>
                <div className="grid grid-cols-2 gap-1.5 border border-dashed border-[#6C7E74] rounded-lg p-2 bg-white">
                  {SCREENS.filter((s) => s.group === group).map((item) => (
                    <WBox
                      key={item.id}
                      label={`${item.code} ${item.shortTitle.toUpperCase()}`}
                      className={`h-10 ${item.id === 'nav-map' ? '!bg-[#E5EBE7]' : ''}`}
                      onClick={() => navigate(item.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      <WBottomNav active={screen} navigate={navigate} />
    </div>
  );
}
