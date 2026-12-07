import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { DESIGN_TOKENS, SCREEN_MAP } from '../data/safezamData';
import type { SafeZamUser, ScreenId } from '../types/safezam';
import { AndroidFrame } from './AndroidFrame';
import { MobileScreensHiFi } from './MobileScreensHiFi';
import { SafeZamLogo } from './SafeZamLogo';

interface MockupsAndSystemProps {
  user: SafeZamUser;
  bookmarkedIds: string[];
  completedHabits: string[];
  onInspectScreen: (id: ScreenId) => void;
}

const noop = () => {};

export function MockupsAndSystem({
  user,
  bookmarkedIds,
  completedHabits,
  onInspectScreen,
}: MockupsAndSystemProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const renderStaticPhone = (id: ScreenId, scale: number, extraClass = '') => {
    const meta = SCREEN_MAP[id];
    return (
      <button
        type="button"
        onClick={() => onInspectScreen(id)}
        title={`Open ${meta.title} in prototype`}
        className={`group text-left cursor-pointer transition-transform duration-300 hover:-translate-y-2 focus:outline-none ${extraClass}`}
      >
        <AndroidFrame
          statusBarTheme={meta.statusBarTheme}
          scale={scale}
          variant="hardware"
          interactive={false}
        >
          <MobileScreensHiFi
            screen={id}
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
        </AndroidFrame>
      </button>
    );
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14">
      {/* Page Title */}
      <div className="pb-6 border-b border-[#DCE5DF] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0F6E42]">Presentation &amp; Brand Guidelines</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102018] tracking-tight mt-1 text-balance">
            Realistic Android Mockups &amp; Design System
          </h1>
          <p className="text-sm text-[#55695E] mt-1.5 max-w-2xl">
            Multi-device Android presentations staged with real UI components. Click any phone to open that exact screen inside the live interactive prototype.
          </p>
        </div>
        <p className="text-xs text-[#55695E] whitespace-nowrap">
          SDG 3 · Good Health &amp; Well-being · Poppins
        </p>
      </div>

      {/* Mockup Scene 1: Hero Trio (Splash · Home Dashboard · Support) */}
      <section className="rounded-3xl bg-gradient-to-br from-[#094A2C] via-[#0F6E42] to-[#0B5A35] text-white p-8 sm:p-12 overflow-hidden">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-medium text-[#BEE9CF]">01. Flagship Composition</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1.5 leading-tight text-balance">
            Awareness, Prevention, and Confidential Care in One Pocket App
          </h2>
          <p className="text-sm text-white/80 mt-2.5 leading-relaxed">
            Built for everyday Android devices across Zamfara State—balancing crisp daylight readability with a calm, supportive green-and-white visual language.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-10 pt-2 pb-2">
          <div className="hidden md:block md:translate-y-8 -rotate-2">
            {renderStaticPhone('splash', 0.56)}
          </div>
          <div className="z-10">
            {renderStaticPhone('home', 0.64)}
          </div>
          <div className="hidden md:block md:translate-y-8 rotate-2">
            {renderStaticPhone('support', 0.56)}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-white/80">
          <span>Splash (01) · Home Dashboard (06) · Help &amp; Support (10)</span>
          <button
            type="button"
            onClick={() => onInspectScreen('home')}
            className="text-white font-semibold flex items-center gap-1.5 hover:underline cursor-pointer"
          >
            <span>Test interactive Home Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Mockup Scene 2: Split Feature — Onboarding Triptych */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-[#DCE5DF] p-7 sm:p-10">
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-medium text-[#0F6E42]">02. Onboarding Journey</p>
          <h2 className="text-2xl font-bold text-[#102018] tracking-tight leading-snug text-balance">
            Three Warm, Stigma-Free First Impressions
          </h2>
          <p className="text-sm text-[#55695E] leading-relaxed">
            Culturally authentic Northern Nigerian illustrations immediately communicate hope, youth empowerment, and respectful listening before asking users to register.
          </p>
          <div className="pt-2 space-y-1.5 text-xs text-[#2C4035]">
            <p>01 · Honest youth &amp; student awareness</p>
            <p>02 · Healthy drug-free daily habits</p>
            <p>03 · Private care across all 14 LGAs</p>
          </div>
          <button
            type="button"
            onClick={() => onInspectScreen('onboarding-1')}
            className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6E42] text-white text-xs font-semibold hover:bg-[#094A2C] transition-colors cursor-pointer"
          >
            <span>Walk through onboarding</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {renderStaticPhone('onboarding-1', 0.48)}
          {renderStaticPhone('onboarding-2', 0.48, 'sm:-translate-y-4')}
          {renderStaticPhone('onboarding-3', 0.48)}
        </div>
      </section>

      {/* Mockup Scene 3: Education, Risks & Zamfara Local Care */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#EDF5F0] rounded-3xl border border-[#D4E2DA] p-7 sm:p-10">
        <div className="lg:col-span-8 order-2 lg:order-1 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {renderStaticPhone('learn', 0.48)}
          {renderStaticPhone('risks', 0.48, 'sm:-translate-y-4')}
          {renderStaticPhone('resources', 0.48)}
        </div>
        <div className="lg:col-span-4 order-1 lg:order-2 space-y-3">
          <p className="text-xs font-medium text-[#0F6E42]">03. Zamfara Care Ecosystem</p>
          <h2 className="text-2xl font-bold text-[#102018] tracking-tight leading-snug text-balance">
            From Fact-Based Learning to Local Clinics in Two Taps
          </h2>
          <p className="text-sm text-[#55695E] leading-relaxed">
            Articles, myth-vs-fact substance guides, and LGA-filtered hospital directories work together so students and parents in Gusau, Kaura Namoda, and Talata Mafara never hit a dead end.
          </p>
          <button
            type="button"
            onClick={() => onInspectScreen('resources')}
            className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#BFD2C7] text-[#094A2C] text-xs font-semibold hover:bg-[#F5F8F6] transition-colors cursor-pointer"
          >
            <span>Explore Zamfara Resources</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Design System Foundation */}
      <section className="space-y-8 pt-4">
        <div>
          <p className="text-xs font-medium text-[#0F6E42]">04. Design System</p>
          <h2 className="text-2xl font-bold text-[#102018] tracking-tight mt-1">
            Consistent Tokens, Typography &amp; Brand Identity
          </h2>
        </div>

        {/* Logo & Grid Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DCE5DF] p-6 flex flex-col justify-between">
            <p className="text-xs font-semibold text-[#102018] mb-4">SafeZam Brand Mark Variants</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#F5F8F6] border border-[#E2EAE5] p-4 flex flex-col items-center gap-2">
                <SafeZamLogo size={46} variant="color" />
                <span className="text-[11px] text-[#55695E]">Primary</span>
              </div>
              <div className="rounded-xl bg-[#0F6E42] p-4 flex flex-col items-center gap-2">
                <SafeZamLogo size={46} variant="inverse" />
                <span className="text-[11px] text-white/85">Inverse</span>
              </div>
              <div className="rounded-xl bg-[#FAFBF9] border border-dashed border-[#6C7E74] p-4 flex flex-col items-center gap-2">
                <SafeZamLogo size={46} variant="wireframe" />
                <span className="text-[11px] text-[#55695E]">Blueprint</span>
              </div>
            </div>
            <p className="text-xs text-[#55695E] leading-relaxed mt-4">
              A protective shield framing twin emerald leaves and a wellness spark—representing safety, renewal, health, and a drug-free future for Zamfara youth.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DCE5DF] p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
            {DESIGN_TOKENS.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <p className="text-xs text-[#55695E]">{m.label}</p>
                <p className="text-base font-bold text-[#102018] font-mono tabular-nums">{m.value}</p>
                <p className="text-[11px] text-[#7B8E83] leading-snug">{m.note}</p>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-4 pt-4 border-t border-[#EEF3F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#102018]">UN SDG 3 · Good Health and Well-being</p>
                <p className="text-xs text-[#55695E] mt-0.5">
                  Directly supports Target 3.5: strengthening the prevention and treatment of substance abuse.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#0F6E42] shrink-0">
                TARGET 3.5
              </span>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="bg-white rounded-2xl border border-[#DCE5DF] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#102018]">
              Green &amp; White Colour System (60 · 30 · 10)
            </h3>
            <span className="text-xs text-[#55695E]">Click any swatch to copy hex</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {DESIGN_TOKENS.colors.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copyHex(c.hex)}
                className="text-left group cursor-pointer"
              >
                <div
                  className="h-16 rounded-xl border border-[#DCE5DF] flex items-end justify-end p-2 transition-transform group-hover:scale-[1.01]"
                  style={{ backgroundColor: c.hex }}
                >
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 ${
                      c.hex === '#FFFFFF' || c.hex === '#F5F8F6' || c.hex === '#E4F3EA'
                        ? 'bg-black/5 text-[#102018]'
                        : 'bg-black/25 text-white'
                    }`}
                  >
                    {copiedHex === c.hex ? (
                      <>
                        <Check className="w-2.5 h-2.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-2.5 h-2.5 opacity-70" /> {c.hex}
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#102018] mt-2">{c.name}</p>
                <p className="text-[11px] text-[#55695E] leading-snug">{c.role}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Typography Scale */}
        <div className="bg-white rounded-2xl border border-[#DCE5DF] p-6">
          <h3 className="text-sm font-semibold text-[#102018] mb-4">
            Poppins Typography Scale
          </h3>
          <div className="divide-y divide-[#EEF3F0]">
            {DESIGN_TOKENS.typography.map((t) => (
              <div
                key={t.role}
                className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:items-center"
              >
                <div className="md:col-span-4">
                  <p className="text-xs font-semibold text-[#102018]">{t.role}</p>
                  <p className="font-mono text-[11px] text-[#55695E]">{t.spec}</p>
                </div>
                <div className="md:col-span-8">
                  <p
                    className={
                      t.role.includes('Display')
                        ? 'text-2xl font-bold text-[#102018]'
                        : t.role.includes('Screen Title')
                          ? 'text-lg font-semibold text-[#102018]'
                          : t.role.includes('Card Heading')
                            ? 'text-sm font-semibold text-[#102018]'
                            : t.role.includes('Numbers')
                              ? 'text-base font-mono font-semibold tabular-nums text-[#0F6E42]'
                              : t.role.includes('Caption')
                                ? 'text-[11px] font-medium text-[#55695E]'
                                : 'text-xs text-[#2C4035]'
                    }
                  >
                    {t.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
