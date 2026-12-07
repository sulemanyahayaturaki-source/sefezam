import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  ChevronRight,
  Eye,
  EyeOff,
  GraduationCap,
  Headphones,
  Heart,
  HeartHandshake,
  Home,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  Phone,
  Pill,
  Search,
  ShieldAlert,
  ShieldCheck,
  User,
  UserRound,
  Users,
} from 'lucide-react';
import { ASSETS } from '../data/safezamData';
import {
  DrugAbuse101Art,
  FigmaHeaderWaves,
  FigmaSafeZamLogo,
  GoogleGIcon,
  Onboarding1HillsArt,
  Onboarding2LaptopArt,
  Onboarding3YouthGroupArt,
  SeedlingHandsThumb,
  ZamfaraMosqueArt,
  ZamfaraStateMapSvg,
} from './FigmaArtwork';
import { SafeImage } from './SafeZamLogo';

export type FigmaFrameId =
  | 'frame-5'
  | 'frame-6'
  | 'frame-8'
  | 'frame-18'
  | 'frame-24'
  | 'frame-31'
  | 'frame-153'
  | 'frame-152'
  | 'frame-151'
  | 'frame-150'
  | 'frame-149';

export interface FigmaFrameMeta {
  id: FigmaFrameId;
  frameName: string;
  label: string;
  shortLabel: string;
  row: 1 | 2;
  darkHeader: boolean;
}

export const FIGMA_FRAMES: FigmaFrameMeta[] = [
  { id: 'frame-5', frameName: 'Frame 5', label: 'Welcome to SafeZam', shortLabel: 'Welcome', row: 1, darkHeader: false },
  { id: 'frame-6', frameName: 'Frame 6', label: 'Onboarding · Learn & Prevent', shortLabel: 'Onboard 2', row: 1, darkHeader: false },
  { id: 'frame-8', frameName: 'Frame 8', label: 'Onboarding · Drug-Free Zamfara', shortLabel: 'Onboard 3', row: 1, darkHeader: false },
  { id: 'frame-18', frameName: 'Frame 18', label: 'Login · Welcome Back', shortLabel: 'Login', row: 1, darkHeader: false },
  { id: 'frame-24', frameName: 'Frame 24', label: 'Sign Up · Create Account', shortLabel: 'Sign Up', row: 1, darkHeader: false },
  { id: 'frame-31', frameName: 'Frame 31', label: 'Forgot Password', shortLabel: 'Reset Pass', row: 1, darkHeader: false },
  { id: 'frame-153', frameName: 'Frame 153', label: 'Home Dashboard', shortLabel: 'Home', row: 2, darkHeader: true },
  { id: 'frame-152', frameName: 'Frame 152', label: 'Learn & Prevent', shortLabel: 'Learn', row: 2, darkHeader: true },
  { id: 'frame-151', frameName: 'Frame 151', label: 'Risks & Information', shortLabel: 'Risks', row: 2, darkHeader: true },
  { id: 'frame-150', frameName: 'Frame 150', label: 'Help & Support', shortLabel: 'Support', row: 2, darkHeader: true },
  { id: 'frame-149', frameName: 'Frame 149', label: 'Zamfara Resources', shortLabel: 'Zamfara', row: 2, darkHeader: true },
];

export const FIGMA_FRAME_MAP: Record<FigmaFrameId, FigmaFrameMeta> = FIGMA_FRAMES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<FigmaFrameId, FigmaFrameMeta>
);

interface FigmaScreensProps {
  frame: FigmaFrameId;
  navigate: (to: FigmaFrameId) => void;
  userName: string;
  onUpdateUserName?: (name: string) => void;
  onNoopAction?: (label: string) => void;
  staticPreview?: boolean;
}

/** Shared top wave header used on Frames 153, 152, 151, 150, 149 */
function CoreHeader({
  title,
  subtitle,
  titleIcon,
  onBellClick,
  onProfileClick,
}: {
  title: React.ReactNode;
  subtitle: string;
  titleIcon?: React.ReactNode;
  onBellClick: () => void;
  onProfileClick: () => void;
}) {
  return (
    <header className="relative shrink-0 px-4 pt-2.5 pb-4 text-white overflow-hidden">
      <FigmaHeaderWaves />
      <div className="relative z-10">
        {/* Top micro brand + bell & profile */}
        <div className="flex items-start justify-between">
          <FigmaSafeZamLogo size="xs" showSubtitle={false} onDark />
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={onBellClick}
              aria-label="Notifications"
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/95 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Bell className="w-[16px] h-[16px]" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={onProfileClick}
              aria-label="Profile"
              className="w-7 h-7 rounded-full bg-white text-[#395841] flex items-center justify-center hover:bg-[#E7F5EB] transition-colors cursor-pointer"
            >
              <UserRound className="w-[16px] h-[16px]" strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Title & subtitle */}
        <div className="mt-2">
          <h1 className="text-[16.5px] font-bold leading-tight tracking-tight flex items-center gap-1.5 text-white">
            {titleIcon}
            <span>{title}</span>
          </h1>
          <p className="text-[10.5px] text-white/90 mt-0.5 leading-snug">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}

/** Shared 5-tab bottom navigation matching Figma exactly: Home | Learn | Risks | Support | Zamfara */
function CoreBottomNav({
  active,
  navigate,
}: {
  active: FigmaFrameId;
  navigate: (to: FigmaFrameId) => void;
}) {
  const tabs: { id: FigmaFrameId; label: string; icon: typeof Home }[] = [
    { id: 'frame-153', label: 'Home', icon: Home },
    { id: 'frame-152', label: 'Learn', icon: BookOpen },
    { id: 'frame-151', label: 'Risks', icon: ShieldAlert },
    { id: 'frame-150', label: 'Support', icon: Users },
    { id: 'frame-149', label: 'Zamfara', icon: MapPin },
  ];

  return (
    <nav
      aria-label="SafeZam bottom navigation"
      className="h-[58px] bg-white border-t border-[#E2E8E4] grid grid-cols-5 items-center px-1 shrink-0"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigate(tab.id)}
            className="flex flex-col items-center justify-center gap-0.5 h-full cursor-pointer group"
          >
            <Icon
              className={`w-[19px] h-[19px] transition-colors ${
                isActive
                  ? 'text-[#30683E]'
                  : 'text-[#4A5A50] group-hover:text-[#30683E]'
              }`}
              strokeWidth={isActive ? 2.4 : 1.75}
              fill={isActive && tab.id === 'frame-153' ? '#30683E' : 'none'}
            />
            <span
              className={`text-[9.5px] leading-none whitespace-nowrap ${
                isActive
                  ? 'font-semibold text-[#30683E]'
                  : 'font-medium text-[#5A6A60]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

/** 3 pagination dots used across Frames 5, 6, 8 */
function OnboardingDots({
  activeIndex,
  navigate,
}: {
  activeIndex: 0 | 1 | 2;
  navigate: (to: FigmaFrameId) => void;
}) {
  const targets: FigmaFrameId[] = ['frame-5', 'frame-6', 'frame-8'];
  return (
    <div className="flex items-center justify-center gap-2.5 my-5" aria-label={`Slide ${activeIndex + 1} of 3`}>
      {targets.map((target, idx) => (
        <button
          key={target}
          type="button"
          onClick={() => navigate(target)}
          aria-label={`Go to slide ${idx + 1}`}
          className={`w-[7px] h-[7px] rounded-full transition-colors cursor-pointer ${
            idx === activeIndex ? 'bg-[#30683E]' : 'bg-[#BFC8C2]'
          }`}
        />
      ))}
    </div>
  );
}

export function FigmaScreens({
  frame,
  navigate,
  userName,
  onUpdateUserName,
  onNoopAction,
  staticPreview = false,
}: FigmaScreensProps) {
  // Auth local form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPass, setSignupPass] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [showSignupConfirm, setShowSignupConfirm] = useState(false);

  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Learn screen search state
  const [learnQuery, setLearnQuery] = useState('');

  const handleUnwired = (label: string) => {
    if (staticPreview) return;
    onNoopAction?.(label);
  };

  // ==================== ROW 1: FRAME 5 — WELCOME TO SAFEZAM ====================
  if (frame === 'frame-5') {
    return (
      <div className="flex-1 bg-white flex flex-col justify-between px-6 pt-12 pb-10 text-center">
        <div className="flex justify-center">
          <FigmaSafeZamLogo size="md" showSubtitle />
        </div>

        <div className="my-2 px-1">
          <Onboarding1HillsArt />
        </div>

        <div>
          <h1 className="text-[18.5px] font-bold text-[#102418] tracking-tight">
            Welcome to SafeZam
          </h1>
          <p className="text-[11.5px] text-[#3B4A40] leading-[1.55] mt-2.5 max-w-[235px] mx-auto">
            A safer, healthier future for the youth of Zamfara State.
          </p>

          <OnboardingDots activeIndex={0} navigate={navigate} />

          <button
            type="button"
            onClick={() => navigate('frame-6')}
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[14px] font-semibold transition-all cursor-pointer shadow-xs"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  // ==================== ROW 1: FRAME 6 — LEARN & PREVENT ====================
  if (frame === 'frame-6') {
    return (
      <div className="flex-1 bg-white flex flex-col justify-between px-6 pt-16 pb-10 text-center">
        <div className="mt-4 px-1">
          <Onboarding2LaptopArt />
        </div>

        <div>
          <h1 className="text-[18.5px] font-bold text-[#102418] tracking-tight">
            Learn &amp; Prevent
          </h1>
          <p className="text-[11.5px] text-[#3B4A40] leading-[1.55] mt-2.5 max-w-[245px] mx-auto">
            Get the right information, learn about the dangers of drug abuse and discover healthy ways to live.
          </p>

          <OnboardingDots activeIndex={1} navigate={navigate} />

          <button
            type="button"
            onClick={() => navigate('frame-8')}
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[14px] font-semibold transition-all cursor-pointer shadow-xs"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // ==================== ROW 1: FRAME 8 — TOGETHER FOR A DRUG-FREE ZAMFARA ====================
  if (frame === 'frame-8') {
    return (
      <div className="flex-1 bg-white flex flex-col justify-between px-6 pt-16 pb-10 text-center">
        <div className="mt-4 px-1">
          <Onboarding3YouthGroupArt />
        </div>

        <div>
          <h1 className="text-[18.5px] font-bold text-[#102418] tracking-tight leading-[1.28]">
            Together for a
            <br />
            Drug-Free Zamfara
          </h1>
          <p className="text-[11.5px] text-[#3B4A40] leading-[1.55] mt-2.5 max-w-[235px] mx-auto">
            Healthy minds, strong communities, brighter future.
          </p>

          <OnboardingDots activeIndex={2} navigate={navigate} />

          <button
            type="button"
            onClick={() => navigate('frame-18')}
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[14px] font-semibold transition-all cursor-pointer shadow-xs"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  // ==================== ROW 1: FRAME 18 — LOGIN ====================
  if (frame === 'frame-18') {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      navigate('frame-153');
    };

    return (
      <div className="flex-1 bg-white flex flex-col justify-center px-6 py-8 overflow-y-auto phone-scroll">
        <div className="flex justify-center mb-7">
          <FigmaSafeZamLogo size="lg" showSubtitle />
        </div>

        <h1 className="text-[22px] font-bold text-[#102418] leading-tight">
          Welcome Back
        </h1>
        <p className="text-[12.5px] text-[#3B4A40] mt-0.5 mb-6">
          Log in to continue
        </p>

        <form onSubmit={handleLogin} className="space-y-3.5">
          <div className="relative">
            <Mail className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Email or Phone Number"
              className="w-full h-[44px] pl-10 pr-3.5 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showLoginPass ? 'text' : 'password'}
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              placeholder="Password"
              className="w-full h-[44px] pl-10 pr-10 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
            <button
              type="button"
              onClick={() => setShowLoginPass((v) => !v)}
              aria-label="Toggle password visibility"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#3B4A40] cursor-pointer"
            >
              {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between text-[10.5px] pt-0.5">
            <label className="inline-flex items-center gap-1.5 text-[#3B4A40] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-[#30683E] cursor-pointer"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => navigate('frame-31')}
              className="font-semibold text-[#1E4F2C] hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[14px] font-semibold transition-all cursor-pointer mt-2"
          >
            Login
          </button>
        </form>

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-[#BFC8C2]" />
          <span className="text-[11px] text-[#55645A]">or</span>
          <div className="flex-1 h-px bg-[#BFC8C2]" />
        </div>

        <button
          type="button"
          onClick={() => navigate('frame-153')}
          className="w-full h-[44px] rounded-xl border border-[#8E9C93] bg-white hover:bg-[#F7FAF8] text-[#102418] text-[12px] font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
        >
          <GoogleGIcon />
          <span>Continue With Google</span>
        </button>

        <p className="text-center text-[11px] text-[#4B5A50] mt-6">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('frame-24')}
            className="font-bold text-[#102418] hover:text-[#30683E] hover:underline cursor-pointer"
          >
            Sign Up
          </button>
        </p>
      </div>
    );
  }

  // ==================== ROW 1: FRAME 24 — CREATE ACCOUNT ====================
  if (frame === 'frame-24') {
    const handleSignup = (e: React.FormEvent) => {
      e.preventDefault();
      if (signupName.trim() && onUpdateUserName) {
        onUpdateUserName(signupName.trim());
      }
      navigate('frame-153');
    };

    return (
      <div className="flex-1 bg-white flex flex-col justify-center px-6 py-7 overflow-y-auto phone-scroll">
        <div className="flex justify-center mb-6">
          <FigmaSafeZamLogo size="lg" showSubtitle />
        </div>

        <h1 className="text-[21px] font-bold text-[#102418] leading-tight">
          Create Account
        </h1>
        <p className="text-[11.5px] text-[#3B4A40] mt-0.5 mb-5">
          Join us in building a drug-free Zamfara
        </p>

        <form onSubmit={handleSignup} className="space-y-3">
          <div className="relative">
            <User className="w-4 h-4 text-[#2C3A31] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={signupName}
              onChange={(e) => setSignupName(e.target.value)}
              placeholder="Full Name"
              className="w-full h-[43px] pl-10 pr-3.5 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
          </div>

          <div className="relative">
            <Mail className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              placeholder="Email or Phone Number"
              className="w-full h-[43px] pl-10 pr-3.5 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showSignupPass ? 'text' : 'password'}
              value={signupPass}
              onChange={(e) => setSignupPass(e.target.value)}
              placeholder="Password"
              className="w-full h-[43px] pl-10 pr-10 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
            <button
              type="button"
              onClick={() => setShowSignupPass((v) => !v)}
              aria-label="Toggle password visibility"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#3B4A40] cursor-pointer"
            >
              {showSignupPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showSignupConfirm ? 'text' : 'password'}
              value={signupConfirm}
              onChange={(e) => setSignupConfirm(e.target.value)}
              placeholder="Confirm Password"
              className="w-full h-[43px] pl-10 pr-10 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
            <button
              type="button"
              onClick={() => setShowSignupConfirm((v) => !v)}
              aria-label="Toggle confirm password visibility"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#3B4A40] cursor-pointer"
            >
              {showSignupConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[14px] font-semibold transition-all cursor-pointer mt-3"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-[11px] text-[#4B5A50] mt-5">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('frame-18')}
            className="font-bold text-[#102418] hover:text-[#30683E] hover:underline cursor-pointer"
          >
            Login
          </button>
        </p>
      </div>
    );
  }

  // ==================== ROW 1: FRAME 31 — FORGOT PASSWORD ====================
  if (frame === 'frame-31') {
    const handleReset = (e: React.FormEvent) => {
      e.preventDefault();
      setResetSent(true);
    };

    return (
      <div className="flex-1 bg-white flex flex-col px-6 pt-14 pb-10">
        <div className="flex justify-center mb-10">
          <FigmaSafeZamLogo size="lg" showSubtitle />
        </div>

        <h1 className="text-[20.5px] font-bold text-[#102418] leading-tight">
          Forgot Password?
        </h1>
        <p className="text-[11.5px] text-[#3B4A40] leading-[1.5] mt-1.5 mb-6">
          Enter your email or phone number and we&apos;ll send you a reset link.
        </p>

        <form onSubmit={handleReset} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-[#4B5A50] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={resetEmail}
              onChange={(e) => {
                setResetEmail(e.target.value);
                setResetSent(false);
              }}
              placeholder="Email or Phone Number"
              className="w-full h-[44px] pl-10 pr-3.5 rounded-xl border border-[#8E9C93] bg-white text-[12px] text-[#102418] placeholder:text-[#7E8C83] focus:outline-none focus:border-[#30683E]"
            />
          </div>

          <button
            type="submit"
            className="w-full h-[46px] rounded-full bg-[#30683E] hover:bg-[#255331] active:scale-[0.985] text-white text-[13.5px] font-semibold transition-all cursor-pointer"
          >
            Send Reset Link
          </button>
        </form>

        {resetSent && (
          <p className="mt-4 text-center text-[11px] font-medium text-[#1F6A34] bg-[#E8F8ED] rounded-xl px-3 py-2">
            Reset link prepared for {resetEmail.trim() || 'your account'}.
          </p>
        )}

        <button
          type="button"
          onClick={() => navigate('frame-18')}
          className="mt-6 text-center text-[12.5px] font-bold text-[#102418] hover:text-[#30683E] hover:underline cursor-pointer"
        >
          Back to Login
        </button>
      </div>
    );
  }

  // ==================== ROW 2: FRAME 153 — HOME DASHBOARD ====================
  if (frame === 'frame-153') {
    const firstName = userName.split(' ')[0] || 'Suleman';
    return (
      <div className="flex-1 min-h-0 flex flex-col bg-white">
        <CoreHeader
          title={`Hello, ${firstName} 👋`}
          subtitle="Stay informed. Make healthy choices."
          onBellClick={() => handleUnwired('Notifications')}
          onProfileClick={() => navigate('frame-18')}
        />

        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-3.5 py-3 space-y-3 bg-white">
          {/* Hero banner card */}
          <div className="rounded-xl bg-[#EEFBF1] border border-[#CFEFD8] overflow-hidden grid grid-cols-[1.08fr_0.92fr] items-stretch min-h-[106px]">
            <div className="p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#1E7B34] shrink-0 mt-0.5" />
                  <h2 className="text-[12px] font-bold text-[#0F2C18] leading-[1.25]">
                    A drug-free life is a brighter future.
                  </h2>
                </div>
                <p className="text-[8.8px] text-[#35553E] mt-1 font-medium">
                  Learn. Prevent. Support.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('frame-152')}
                className="mt-2 self-start px-2.5 py-1 rounded-full bg-[#30683E] hover:bg-[#255331] text-white text-[9.5px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Explore Tips</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
            <div className="relative bg-[#C9EED3] overflow-hidden">
              <SafeImage
                src={ASSETS.onboardingPrevention}
                alt="Happy youths in Zamfara State"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 4-column Quick Navigation Tiles */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { id: 'frame-152' as FigmaFrameId, label: 'Learn & Prevent', icon: BookOpen },
              { id: 'frame-151' as FigmaFrameId, label: 'Risks & Information', icon: ShieldAlert },
              { id: 'frame-150' as FigmaFrameId, label: 'Help & Support', icon: Headphones },
              { id: 'frame-149' as FigmaFrameId, label: 'Zamfara Resources', icon: MapPin },
            ].map((tile) => {
              const Icon = tile.icon;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => navigate(tile.id)}
                  className="bg-[#E8FCEF] hover:bg-[#D5F6E1] border border-[#CDEED8] rounded-xl py-2.5 px-1 flex flex-col items-center justify-center text-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Icon className="w-[18px] h-[18px] text-[#1F7434]" strokeWidth={2} />
                  <span className="text-[8.3px] font-semibold text-[#173220] leading-[1.2]">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Latest Information */}
          <section>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[12.5px] font-bold text-[#102418]">Latest Information</h3>
              <button
                type="button"
                onClick={() => navigate('frame-152')}
                className="text-[10px] font-medium text-[#30683E] inline-flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                <span>See All</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('frame-151')}
              className="w-full text-left bg-[#F4FDF7] hover:bg-[#E7F9EC] border border-[#D4EEDF] rounded-xl p-2 flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <div className="w-[70px] h-[70px] rounded-lg overflow-hidden shrink-0">
                <SeedlingHandsThumb />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8.5px] font-semibold text-[#1E7B34]">
                  Health &amp; Awareness
                </p>
                <p className="text-[11.5px] font-bold text-[#102418] leading-snug mt-0.5">
                  The Risks of Drug Abuse
                </p>
                <p className="text-[9px] text-[#3F5345] leading-snug mt-0.5 line-clamp-2">
                  Understand the health, social and emotional effects.
                </p>
                <p className="text-[8px] text-[#556A5C] mt-1 inline-flex items-center gap-1">
                  <Calendar className="w-2.5 h-2.5" />
                  <span>Nov 04, 2026</span>
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#30683E] shrink-0" />
            </button>
          </section>

          {/* Quick Tips */}
          <section>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[12.5px] font-bold text-[#102418]">Quick Tips</h3>
              <button
                type="button"
                onClick={() => navigate('frame-152')}
                className="text-[10px] font-medium text-[#30683E] inline-flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                <span>See All</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('frame-152')}
              className="w-full text-left bg-[#D9FFE4] hover:bg-[#C6F8D4] rounded-xl p-3 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-[#30683E] text-white flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5" strokeWidth={2.1} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-[#102418]">Stay Informed</p>
                <p className="text-[9px] text-[#294031] leading-snug mt-0.5">
                  Knowledge is power. Learn about the dangers of drug abuse and how to stay safe.
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#30683E] shrink-0" />
            </button>
          </section>

          {/* Need Support? Dark Green Strip */}
          <div className="rounded-xl bg-[#386844] text-white px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold leading-tight">Need Support?</p>
                <p className="text-[8.2px] text-white/85 truncate mt-0.5">
                  You&apos;re not alone. Get help, talk to someone.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('frame-150')}
              className="px-2.5 py-1 rounded-full bg-white text-[#234E2E] text-[9px] font-bold inline-flex items-center gap-0.5 shrink-0 hover:bg-[#E7F8EC] transition-colors cursor-pointer"
            >
              <span>Get Help</span>
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>

        <CoreBottomNav active="frame-153" navigate={navigate} />
      </div>
    );
  }

  // ==================== ROW 2: FRAME 152 — LEARN & PREVENT ====================
  if (frame === 'frame-152') {
    const topics = [
      { id: 'types', title: 'Types of Drug', icon: Pill, target: 'frame-151' as FigmaFrameId },
      { id: 'tips', title: 'Prevention Tips', icon: ShieldCheck, target: 'frame-152' as FigmaFrameId },
      { id: 'healthy', title: 'Healthy Lifestyle', icon: Heart, target: 'frame-152' as FigmaFrameId },
    ];
    const q = learnQuery.trim().toLowerCase();
    const visibleTopics = q
      ? topics.filter((t) => t.title.toLowerCase().includes(q))
      : topics;

    return (
      <div className="flex-1 min-h-0 flex flex-col bg-white">
        <CoreHeader
          title="Learn & Prevent"
          subtitle="Get informed. Make healthy choices."
          onBellClick={() => handleUnwired('Notifications')}
          onProfileClick={() => navigate('frame-18')}
        />

        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-3.5 py-3.5 space-y-4 bg-white">
          {/* Search topics bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#5D6D62] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={learnQuery}
              onChange={(e) => setLearnQuery(e.target.value)}
              placeholder="Search topics..."
              className="w-full h-[36px] pl-9 pr-3.5 rounded-full bg-[#E8ECE9] text-[11px] text-[#102418] placeholder:text-[#5D6D62] focus:outline-none focus:ring-2 focus:ring-[#30683E]/40"
            />
          </div>

          {/* Drug Abuse 101 Feature Mint Card */}
          <div className="rounded-2xl bg-[#D2F6DC] p-3.5 grid grid-cols-[1fr_1.05fr] items-center gap-2 min-h-[168px]">
            <div className="flex flex-col justify-between h-full py-1">
              <div>
                <div className="w-8 h-8 rounded-lg bg-[#288D3A]/15 text-[#1F6A34] flex items-center justify-center mb-2">
                  <BookOpen className="w-4 h-4" />
                </div>
                <h2 className="text-[16px] font-bold text-[#102418] leading-[1.18]">
                  Drug Abuse 101
                </h2>
                <p className="text-[9.8px] text-[#284030] leading-[1.4] mt-1.5">
                  What you need to know about drug abuse.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('frame-151')}
                className="mt-3 self-start px-3 py-1.5 rounded-full bg-[#30683E] hover:bg-[#255331] text-white text-[10px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Read More</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="h-[146px] flex items-center justify-center">
              <DrugAbuse101Art />
            </div>
          </div>

          {/* Popular Topics */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[12.5px] font-bold text-[#102418]">Popular Topics</h3>
              <button
                type="button"
                onClick={() => handleUnwired('See All Popular Topics')}
                className="text-[10px] font-medium text-[#30683E] inline-flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                <span>See All</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>
            {visibleTopics.length === 0 ? (
              <p className="text-[11px] text-[#5D6D62] py-4 text-center bg-[#F4F8F5] rounded-xl">
                No topics match &ldquo;{learnQuery}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2.5">
                {visibleTopics.map((topic) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() =>
                        topic.target !== 'frame-152'
                          ? navigate(topic.target)
                          : handleUnwired(topic.title)
                      }
                      className="bg-[#D9FFE4] hover:bg-[#C4F6D3] rounded-xl py-4 px-2 flex flex-col items-center justify-center text-center gap-2 transition-colors cursor-pointer"
                    >
                      <Icon className="w-7 h-7 text-[#1F7434]" strokeWidth={1.75} />
                      <span className="text-[10.5px] font-semibold text-[#102418] leading-tight">
                        {topic.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Bottom Banner */}
          <button
            type="button"
            onClick={() => navigate('frame-149')}
            className="w-full text-left rounded-xl bg-[#A1DAB1] hover:bg-[#91D0A3] px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#30683E]/15 text-[#174623] flex items-center justify-center shrink-0">
              <Megaphone className="w-6 h-6 -rotate-12" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-bold text-[#0F2816] leading-tight">
                Together for a Drug-Free Zamfara
              </p>
              <p className="text-[9.5px] text-[#1D3E27] mt-0.5">
                Stay informed. Stay safe.
              </p>
            </div>
            <span className="w-6 h-6 rounded-full bg-[#1C3B24] text-white flex items-center justify-center shrink-0">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <CoreBottomNav active="frame-152" navigate={navigate} />
      </div>
    );
  }

  // ==================== ROW 2: FRAME 151 — RISKS & INFORMATION ====================
  if (frame === 'frame-151') {
    const riskGroups = [
      {
        heading: 'Health Risks',
        seeAll: true,
        title: 'Physical Health',
        desc: 'Can damage your brain, liver, heart and more.',
        icon: Heart,
      },
      {
        heading: 'Social Risks',
        seeAll: false,
        title: 'Family & Friends',
        desc: 'Can destroy relationships and lead to isolation.',
        icon: Users,
      },
      {
        heading: 'Future Risks',
        seeAll: false,
        title: 'Education & Career',
        desc: 'Can affect your studies, job and dreams.',
        icon: GraduationCap,
      },
    ];

    return (
      <div className="flex-1 min-h-0 flex flex-col bg-white">
        <CoreHeader
          title="Risks & Information"
          subtitle="Know the risks. Protect your future."
          onBellClick={() => handleUnwired('Notifications')}
          onProfileClick={() => navigate('frame-18')}
        />

        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-3.5 py-3.5 space-y-3 bg-white">
          {/* Red Warning Alert Card */}
          <div className="rounded-xl bg-[#FFB9B9] border border-[#F09A9A] px-3 py-2.5 flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-9 h-9 text-[#C62828] fill-[#C62828] stroke-white" strokeWidth={1.8} />
            </div>
            <div>
              <h2 className="text-[12.5px] font-bold text-[#6E1111] leading-tight">
                Drug Abuse is Dangerous!
              </h2>
              <p className="text-[9.5px] text-[#5C1A1A] leading-snug mt-0.5">
                It can harm your health, mind and future.
              </p>
            </div>
          </div>

          {/* 3 Neutral Grey Risk Cards */}
          {riskGroups.map((item) => {
            const Icon = item.icon;
            return (
              <section key={item.heading}>
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-[12px] font-bold text-[#102418]">{item.heading}</h3>
                  {item.seeAll && (
                    <button
                      type="button"
                      onClick={() => handleUnwired('See All Health Risks')}
                      className="text-[10px] font-medium text-[#30683E] inline-flex items-center gap-0.5 hover:underline cursor-pointer"
                    >
                      <span>See All</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleUnwired(item.title)}
                  className="w-full text-left rounded-xl bg-[#D9D9D9] hover:bg-[#CECECE] px-3.5 py-3.5 flex items-center gap-3.5 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 flex items-center justify-center text-[#2B3D30] shrink-0">
                    <Icon
                      className="w-9 h-9"
                      strokeWidth={1.8}
                      fill={item.icon === Heart ? '#2B3D30' : 'none'}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-bold text-[#102418] leading-tight">
                      {item.title}
                    </p>
                    <p className="text-[9.8px] text-[#2C3A31] leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </button>
              </section>
            );
          })}

          {/* Bottom Say No Mint Banner */}
          <button
            type="button"
            onClick={() => navigate('frame-150')}
            className="w-full text-left rounded-xl bg-[#C1F0CE] hover:bg-[#B0E8BF] px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer mt-1"
          >
            <ShieldCheck className="w-7 h-7 text-[#1B5E2E] fill-[#1B5E2E] stroke-white shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-bold text-[#0F2816] leading-tight">
                Say No to Drug Abuse!
              </p>
              <p className="text-[9.5px] text-[#22452D] mt-0.5">
                Choose a healthy and productive life.
              </p>
            </div>
            <span className="w-6 h-6 rounded-full bg-[#1C4D2A] text-white flex items-center justify-center shrink-0">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <CoreBottomNav active="frame-151" navigate={navigate} />
      </div>
    );
  }

  // ==================== ROW 2: FRAME 150 — HELP & SUPPORT ====================
  if (frame === 'frame-150') {
    const cards = [
      {
        id: 'counselor',
        title: 'Talk to a Counselor',
        desc: 'Chat with a professional for advice and support.',
        icon: 'counselor' as const,
      },
      {
        id: 'hotline',
        title: 'Hotline',
        desc: 'Call us for immediate help.',
        phone: '+2347047048125',
        icon: 'hotline' as const,
      },
      {
        id: 'chat',
        title: 'Live Chat',
        desc: 'Get support via chat anytime.',
        icon: 'chat' as const,
      },
      {
        id: 'report',
        title: 'Report a Case',
        desc: 'Report drug abuse activity in your community.',
        icon: 'report' as const,
      },
    ];

    return (
      <div className="flex-1 min-h-0 flex flex-col bg-white">
        <CoreHeader
          title="Help & Support"
          subtitle="You are not alone, we are here to help."
          onBellClick={() => handleUnwired('Notifications')}
          onProfileClick={() => navigate('frame-18')}
        />

        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-3.5 py-3.5 space-y-3 bg-white flex flex-col justify-between">
          <div className="space-y-3">
            {cards.map((c) => {
              const isHotline = c.id === 'hotline';
              const inner = (
                <>
                  <div className="w-10 h-10 flex items-center justify-center shrink-0">
                    {c.icon === 'counselor' && (
                      <UserRound className="w-8 h-8 text-[#2B3D30]" fill="#2B3D30" strokeWidth={1.5} />
                    )}
                    {c.icon === 'hotline' && (
                      <Phone className="w-7 h-7 text-[#2B3D30]" fill="#2B3D30" strokeWidth={1.6} />
                    )}
                    {c.icon === 'chat' && (
                      <MessagesSquare className="w-7 h-7 text-[#2B3D30]" fill="#2B3D30" strokeWidth={1.5} />
                    )}
                    {c.icon === 'report' && (
                      <div className="relative flex items-center justify-center">
                        <AlertTriangle className="w-9 h-9 text-[#C62828] fill-[#C62828] stroke-white" strokeWidth={1.6} />
                        <span className="absolute bottom-[4px] text-[6.5px] font-bold text-white tracking-tight">
                          SOS
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold text-[#102418] leading-tight">
                      {c.title}
                    </p>
                    <p className="text-[9.8px] text-[#2C3A31] leading-snug mt-0.5">
                      {c.desc}
                    </p>
                    {c.phone && (
                      <p className="text-[11px] font-bold text-[#102418] tabular-nums mt-0.5">
                        {c.phone}
                      </p>
                    )}
                  </div>
                  <span className="w-6 h-6 rounded-full bg-[#3D4A41] text-white flex items-center justify-center shrink-0">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </>
              );

              if (isHotline) {
                return (
                  <a
                    key={c.id}
                    href="tel:+2347047048125"
                    onClick={() => handleUnwired('Hotline +2347047048125')}
                    className="w-full text-left rounded-xl bg-[#D9D9D9] hover:bg-[#CECECE] px-3.5 py-3.5 flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleUnwired(c.title)}
                  className="w-full text-left rounded-xl bg-[#D9D9D9] hover:bg-[#CECECE] px-3.5 py-3.5 flex items-center gap-3 transition-colors cursor-pointer"
                >
                  {inner}
                </button>
              );
            })}
          </div>

          {/* Bottom Together for a Drug-Free Zamfara mint banner with mosque art */}
          <button
            type="button"
            onClick={() => navigate('frame-149')}
            className="w-full text-left rounded-xl bg-[#C1F0CE] hover:bg-[#B0E8BF] px-3 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer"
          >
            <HeartHandshake className="w-7 h-7 text-[#1D5E2F] shrink-0" strokeWidth={1.8} />
            <div className="min-w-0 flex-1 text-center">
              <p className="text-[11.5px] font-bold text-[#0F2816] leading-tight">
                Together for a Drug-Free Zamfara
              </p>
              <p className="text-[8.2px] text-[#22452D] mt-0.5">
                Healthy Community, Brighter Future.
              </p>
            </div>
            <ZamfaraMosqueArt className="w-10 h-9 shrink-0" />
          </button>
        </div>

        <CoreBottomNav active="frame-150" navigate={navigate} />
      </div>
    );
  }

  // ==================== ROW 2: FRAME 149 — ZAMFARA RESOURCES ====================
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
      <CoreHeader
        title="Zamfara Resources"
        subtitle="Find local resources and information in Zamfara State."
        titleIcon={<MapPin className="w-4 h-4 text-white fill-white/25 shrink-0" />}
        onBellClick={() => handleUnwired('Notifications')}
        onProfileClick={() => navigate('frame-18')}
      />

      <div className="flex-1 min-h-0 overflow-y-auto phone-scroll px-3.5 py-3.5 space-y-4 bg-white flex flex-col justify-between">
        <div className="space-y-4">
          {/* Zamfara State Map Mint Card */}
          <button
            type="button"
            onClick={() => handleUnwired('Zamfara State Overview')}
            className="w-full text-left rounded-xl bg-[#C1F0CE] hover:bg-[#B0E8BF] px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer"
          >
            <ZamfaraStateMapSvg className="w-14 h-12 shrink-0" />
            <div className="min-w-0 flex-1">
              <h2 className="text-[14px] font-bold text-[#0F2816] leading-tight">
                Zamfara State
              </h2>
              <p className="text-[10px] text-[#22452D] mt-0.5 leading-snug">
                Healthy People,
                <br />
                Drug-Free Zamfara
              </p>
            </div>
            <span className="w-6 h-6 rounded-full bg-[#1C4D2A] text-white flex items-center justify-center shrink-0">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Local Resources 3-column grid */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[12.5px] font-bold text-[#102418]">Local Resources</h3>
              <button
                type="button"
                onClick={() => handleUnwired('See All Local Resources')}
                className="text-[10px] font-medium text-[#30683E] hover:underline cursor-pointer"
              >
                See All
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Health Facilities', icon: Building2 },
                { label: 'Support Centers', icon: HeartHandshake },
                { label: 'Awareness Programs', icon: BookOpen },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleUnwired(item.label)}
                    className="bg-[#D9FFE4] hover:bg-[#C4F6D3] rounded-xl py-4 px-1.5 flex flex-col items-center justify-center text-center gap-2 transition-colors cursor-pointer"
                  >
                    <Icon className="w-6 h-6 text-[#1E6B33]" strokeWidth={2} />
                    <span className="text-[10px] font-semibold text-[#102418] leading-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* About Zamfara */}
          <section>
            <h3 className="text-[12.5px] font-bold text-[#102418] mb-2">About Zamfara</h3>
            <div className="rounded-xl bg-[#F2F2F2] border border-[#E5E5E5] p-3.5 flex items-center gap-3">
              <ZamfaraMosqueArt className="w-16 h-14 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold text-[#102418] leading-tight">
                  Zamfara State
                </p>
                <p className="text-[9.5px] text-[#35443A] leading-[1.45] mt-1">
                  A peaceful and progressive state committed to the health and well-being of its people.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Dark Green CTA Strip */}
        <button
          type="button"
          onClick={() => navigate('frame-150')}
          className="w-full text-left rounded-xl bg-[#386844] hover:bg-[#2C5537] text-white px-3.5 py-3 flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
        >
          <ShieldCheck className="w-6 h-6 text-[#C1F0CE] shrink-0" strokeWidth={2} />
          <span className="text-[11.5px] font-semibold leading-snug flex-1">
            Let&apos;s Build a Drug-Free Zamfara together
          </span>
          <span className="w-6 h-6 rounded-full bg-white text-[#234E2E] flex items-center justify-center shrink-0">
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>

      <CoreBottomNav active="frame-149" navigate={navigate} />
    </div>
  );
}
