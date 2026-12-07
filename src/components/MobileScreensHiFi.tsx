import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Eye,
  EyeOff,
  HeartHandshake,
  Home,
  Lock,
  Mail,
  MapPin,
  MessageSquareHeart,
  Phone,
  RefreshCw,
  Search,
  Send,
  Shield,
  ShieldAlert,
  User,
  X,
} from 'lucide-react';
import {
  ARTICLES,
  ASSETS,
  COMMUNITY_ACTIVITIES,
  HELPLINES,
  PREVENTION_HABITS,
  REFUSAL_SCRIPTS,
  SCREENS,
  SELF_CHECK_QUESTIONS,
  SUBSTANCE_RISKS,
  ZAMFARA_LGAS,
  ZAMFARA_RESOURCES,
} from '../data/safezamData';
import type {
  ArticleItem,
  HelplineItem,
  SafeZamUser,
  ScreenId,
  ZamfaraResource,
} from '../types/safezam';
import { SafeImage, SafeZamLogo } from './SafeZamLogo';

export interface MobileScreenProps {
  screen: ScreenId;
  navigate: (to: ScreenId) => void;
  goBack: () => void;
  user: SafeZamUser;
  setUser: (u: SafeZamUser) => void;
  bookmarkedIds: string[];
  toggleBookmark: (id: string) => void;
  completedHabits: string[];
  toggleHabit: (id: string) => void;
  showHotspots?: boolean;
  staticPreview?: boolean;
}

function AndroidBottomNav({
  active,
  navigate,
  showHotspots,
}: {
  active: ScreenId;
  navigate: (to: ScreenId) => void;
  showHotspots?: boolean;
}) {
  const tabs: { id: ScreenId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'prevention', label: 'Tips', icon: Shield },
    { id: 'support', label: 'Support', icon: HeartHandshake },
    { id: 'nav-map', label: 'Map', icon: Compass },
  ];

  const mappedActive: ScreenId =
    active === 'risks' ? 'learn' : active === 'resources' ? 'support' : active;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="h-[64px] bg-white border-t border-[#E3EBE6] px-1.5 grid grid-cols-5 items-center shrink-0"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = mappedActive === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigate(tab.id)}
            className={`flex flex-col items-center justify-center min-h-[48px] cursor-pointer transition-colors ${
              showHotspots && !isActive ? 'rounded-xl hover:bg-[#F1F8F4]' : ''
            }`}
          >
            <span
              className={`w-11 h-7 rounded-full flex items-center justify-center transition-colors ${
                isActive ? 'bg-[#E4F3EA] text-[#0F6E42]' : 'text-[#55695E]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 1.9} />
            </span>
            <span
              className={`text-[10px] leading-tight mt-0.5 whitespace-nowrap ${
                isActive ? 'font-semibold text-[#0F6E42]' : 'font-medium text-[#55695E]'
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

export function MobileScreensHiFi({
  screen,
  navigate,
  goBack,
  user,
  setUser,
  bookmarkedIds,
  toggleBookmark,
  completedHabits,
  toggleHabit,
  showHotspots = false,
  staticPreview = false,
}: MobileScreenProps) {
  // Interactive screen-local states
  const [loginIdentifier, setLoginIdentifier] = useState(user.email);
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupRole, setSignupRole] = useState<SafeZamUser['role']>('Youth / Student');
  const [signupLga, setSignupLga] = useState('Gusau');
  const [signupContact, setSignupContact] = useState('');
  const [signupPass, setSignupPass] = useState('');

  const [resetContact, setResetContact] = useState('amina.bello@gusau.ng');
  const [resetStep, setResetStep] = useState<'input' | 'otp' | 'done'>('input');
  const [otpDigits, setOtpDigits] = useState('4829');

  const [homeQuery, setHomeQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);

  const [learnCategory, setLearnCategory] = useState<'All' | 'Youth' | 'Parents' | 'Students' | 'Health' | 'Saved'>('All');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const [selectedSubstanceId, setSelectedSubstanceId] = useState(SUBSTANCE_RISKS[0].id);
  const [impactTab, setImpactTab] = useState<'physical' | 'mental' | 'academic' | 'social'>('physical');
  const [revealedMyth, setRevealedMyth] = useState<Record<string, boolean>>({});

  const [scriptIndex, setScriptIndex] = useState(0);

  const [activeHelpline, setActiveHelpline] = useState<HelplineItem | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [selfCheckAnswers, setSelfCheckAnswers] = useState<Record<string, boolean>>({});
  const [showSelfCheckResult, setShowSelfCheckResult] = useState(false);
  const [anonQuestion, setAnonQuestion] = useState('');
  const [anonSubmitted, setAnonSubmitted] = useState(false);

  const [resourceQuery, setResourceQuery] = useState('');
  const [resourceLga, setResourceLga] = useState('All LGAs');
  const [resourceType, setResourceType] = useState('All');
  const [activeResource, setActiveResource] = useState<ZamfaraResource | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    if (staticPreview) return;
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2400);
  };

  const handleCopyNumber = (phone: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(phone).catch(() => {});
    }
    setCopiedPhone(phone);
    triggerToast(`Copied ${phone}`);
    window.setTimeout(() => setCopiedPhone(null), 1800);
  };

  const hs = showHotspots ? 'hotspot-outline' : '';

  const searchResults = useMemo(() => {
    const q = homeQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { label: string; meta: string; target: ScreenId; article?: ArticleItem }[] = [];
    for (const art of ARTICLES) {
      if (art.title.toLowerCase().includes(q) || art.summary.toLowerCase().includes(q) || art.category.toLowerCase().includes(q)) {
        items.push({ label: art.title, meta: `Learn · ${art.category}`, target: 'learn', article: art });
      }
    }
    for (const sub of SUBSTANCE_RISKS) {
      if (sub.name.toLowerCase().includes(q) || sub.localNote.toLowerCase().includes(q)) {
        items.push({ label: sub.name, meta: `Risks · ${sub.riskLevel}`, target: 'risks' });
      }
    }
    for (const res of ZAMFARA_RESOURCES) {
      if (res.name.toLowerCase().includes(q) || res.lga.toLowerCase().includes(q) || res.type.toLowerCase().includes(q)) {
        items.push({ label: res.name, meta: `Resources · ${res.lga}`, target: 'resources' });
      }
    }
    return items.slice(0, 5);
  }, [homeQuery]);

  const filteredArticles = useMemo(() => {
    if (learnCategory === 'All') return ARTICLES;
    if (learnCategory === 'Saved') return ARTICLES.filter((a) => bookmarkedIds.includes(a.id));
    return ARTICLES.filter((a) => a.category === learnCategory);
  }, [learnCategory, bookmarkedIds]);

  const activeSubstance = useMemo(
    () => SUBSTANCE_RISKS.find((s) => s.id === selectedSubstanceId) || SUBSTANCE_RISKS[0],
    [selectedSubstanceId]
  );

  const filteredResources = useMemo(() => {
    const q = resourceQuery.trim().toLowerCase();
    return ZAMFARA_RESOURCES.filter((r) => {
      const matchLga = resourceLga === 'All LGAs' || r.lga === resourceLga;
      const matchType = resourceType === 'All' || r.type === resourceType;
      const matchQ =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.lga.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q) ||
        r.services.some((s) => s.toLowerCase().includes(q));
      return matchLga && matchType && matchQ;
    });
  }, [resourceLga, resourceQuery, resourceType]);

  const firstName = user.name.split(' ')[0] || 'Friend';

  // ---------------- SCREEN 01: SPLASH ----------------
  if (screen === 'splash') {
    return (
      <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-[#0F6E42] via-[#0B5B36] to-[#094A2C] text-white px-7 py-10 relative overflow-hidden">
        {/* Subtle geometric architectural arch motif inspired by Gusau */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          className="absolute -bottom-16 -right-14 w-[280px] h-[280px] opacity-[0.07] pointer-events-none"
        >
          <path d="M180 20C95 20 40 95 40 190V340H320V190C320 95 265 20 180 20Z" stroke="white" strokeWidth="18" fill="none" />
          <path d="M180 80C125 80 90 130 90 195V340H270V195C270 130 235 80 180 80Z" stroke="white" strokeWidth="10" fill="none" />
        </svg>

        <div className="text-center pt-4">
          <p className="text-[11px] font-medium tracking-wide text-white/75">
            Zamfara State · Nigeria
          </p>
        </div>

        <div className="flex flex-col items-center text-center relative z-10">
          <div className="w-[104px] h-[104px] rounded-[30px] bg-white/12 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6 shadow-[0_18px_36px_rgba(4,28,16,0.28)]">
            <SafeZamLogo size={68} variant="inverse" />
          </div>
          <h1 className="text-[32px] font-bold tracking-tight leading-none text-white">
            SafeZam
          </h1>
          <p className="text-[13px] font-medium text-[#D6EFE0] mt-2.5 max-w-[230px] leading-relaxed">
            Drug Abuse Prevention &amp; Health Awareness
          </p>
          <div className="w-28 h-[3px] rounded-full bg-white/20 overflow-hidden mt-7">
            <div className="w-2/3 h-full rounded-full bg-white" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3 pb-1">
          <button
            type="button"
            onClick={() => navigate('onboarding-1')}
            className={`w-full h-[48px] rounded-2xl bg-white text-[#094A2C] text-[13.5px] font-semibold flex items-center justify-center gap-2 hover:bg-[#F1F8F4] active:scale-[0.98] transition-all cursor-pointer shadow-sm ${hs}`}
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-[12px] font-medium text-white/85 hover:text-white py-1.5 cursor-pointer"
          >
            Already have an account? Sign in
          </button>
          <p className="text-[10.5px] text-white/65 pt-2 text-center">
            SDG 3 · Good Health and Well-being
          </p>
        </div>
      </div>
    );
  }

  // ---------------- SCREEN 02A–C: THREE ONBOARDING SCREENS ----------------
  if (screen === 'onboarding-1' || screen === 'onboarding-2' || screen === 'onboarding-3') {
    const slides = {
      'onboarding-1': {
        step: 1,
        kicker: '01 · Awareness',
        title: 'Honest Knowledge Protects Futures',
        body: 'Explore clear, reliable facts about drug abuse, brain health, and early warning signs made for youths, students, and parents across Zamfara State.',
        image: ASSETS.onboardingAwareness,
        alt: 'Two Northern Nigerian students reading a wellness guide book together beneath neem trees',
        next: 'onboarding-2' as ScreenId,
        prev: 'splash' as ScreenId,
        cta: 'Next',
      },
      'onboarding-2': {
        step: 2,
        kicker: '02 · Prevention',
        title: 'Build Strong, Drug-Free Daily Habits',
        body: 'Practice calm ways to say no to peer pressure, follow healthy routines, and discover positive sports and learning circles in your community.',
        image: ASSETS.onboardingPrevention,
        alt: 'Energetic Northern Nigerian youths enjoying football and creative activities in a green park',
        next: 'onboarding-3' as ScreenId,
        prev: 'onboarding-1' as ScreenId,
        cta: 'Next',
      },
      'onboarding-3': {
        step: 3,
        kicker: '03 · Support & Hope',
        title: 'Confidential Help Is Always Within Reach',
        body: 'No shame and no judgment. Connect privately with free helplines, hospitals, and youth counselling desks across all 14 LGAs in Zamfara.',
        image: ASSETS.onboardingSupport,
        alt: 'Supportive Nigerian healthcare counsellor talking calmly with a young student in a bright room',
        next: 'signup' as ScreenId,
        prev: 'onboarding-2' as ScreenId,
        cta: 'Create Account',
      },
    };
    const slide = slides[screen];

    return (
      <div className="flex-1 flex flex-col justify-between bg-white px-5 pt-3 pb-6">
        {/* Top bar */}
        <div className="flex items-center justify-between h-10">
          {slide.step > 1 ? (
            <button
              type="button"
              onClick={() => navigate(slide.prev)}
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
              aria-label="Previous onboarding slide"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <SafeZamLogo size={22} />
              <span className="text-[12.5px] font-semibold text-[#0F6E42]">SafeZam</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-[12.5px] font-medium text-[#55695E] hover:text-[#0F6E42] px-2 py-2 cursor-pointer"
          >
            Skip
          </button>
        </div>

        {/* Illustration */}
        <div className="my-2">
          <div className="w-full aspect-[4/3] rounded-[24px] overflow-hidden bg-[#EDF7F1] border border-[#DCE5DF]">
            <SafeImage
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
              fallbackLabel={slide.title}
            />
          </div>
        </div>

        {/* Copy */}
        <div className="px-1 text-center">
          <p className="text-[11.5px] font-semibold text-[#0F6E42] mb-1.5">{slide.kicker}</p>
          <h2 className="text-[21px] font-bold text-[#102018] leading-[1.25] tracking-tight text-balance">
            {slide.title}
          </h2>
          <p className="text-[12.5px] text-[#55695E] leading-[1.6] mt-2.5">
            {slide.body}
          </p>
        </div>

        {/* Step dots + CTA */}
        <div className="pt-4 flex flex-col items-center gap-4">
          <div className="flex items-center gap-1.5" aria-label={`Step ${slide.step} of 3`}>
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() =>
                  navigate(n === 1 ? 'onboarding-1' : n === 2 ? 'onboarding-2' : 'onboarding-3')
                }
                aria-label={`Go to slide ${n}`}
                className={`h-[6px] rounded-full transition-all cursor-pointer ${
                  n === slide.step ? 'w-7 bg-[#0F6E42]' : 'w-2 bg-[#D1DDD6]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate(slide.next)}
            className={`w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 hover:bg-[#094A2C] active:scale-[0.98] transition-all cursor-pointer ${hs}`}
          >
            <span>{slide.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {slide.step === 3 ? (
            <button
              type="button"
              onClick={() => navigate('login')}
              className="text-[12px] font-medium text-[#0F6E42] hover:underline cursor-pointer"
            >
              Sign in to existing account
            </button>
          ) : (
            <p className="text-[11px] text-[#7B8E83]">Step {slide.step} of 3 · Drug-Free Zamfara</p>
          )}
        </div>
      </div>
    );
  }

  // ---------------- SCREEN 03: LOGIN ----------------
  if (screen === 'login') {
    const submitLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (!loginIdentifier.trim()) {
        setLoginError('Please enter your phone number or email.');
        return;
      }
      setLoginError('');
      setUser({ ...user, email: loginIdentifier.trim() });
      navigate('home');
    };

    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-4 pb-6 overflow-y-auto phone-scroll">
        <div className="flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={() => navigate('onboarding-3')}
            className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
            aria-label="Back to onboarding"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#55695E] font-medium">Private &amp; Secure</span>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <SafeZamLogo size={42} />
          <div>
            <h1 className="text-[21px] font-bold text-[#102018] leading-tight">Welcome back</h1>
            <p className="text-[12px] text-[#55695E]">Sign in to continue with SafeZam</p>
          </div>
        </div>

        <form onSubmit={submitLogin} className="space-y-4">
          <div>
            <label className="block text-[11.5px] font-medium text-[#2C4035] mb-1.5">
              Phone number or email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#7B8E83] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={loginIdentifier}
                onChange={(e) => setLoginIdentifier(e.target.value)}
                placeholder="0803 000 0000 or name@email.com"
                className="w-full h-[46px] pl-10 pr-3.5 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11.5px] font-medium text-[#2C4035]">Password</label>
              <button
                type="button"
                onClick={() => navigate('forgot-password')}
                className="text-[11px] font-medium text-[#0F6E42] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#7B8E83] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-[46px] pl-10 pr-10 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#55695E] cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {loginError && <p className="text-[11.5px] text-[#B42318]">{loginError}</p>}

          <button
            type="submit"
            className={`w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold hover:bg-[#094A2C] active:scale-[0.98] transition-all cursor-pointer mt-2 ${hs}`}
          >
            Sign In
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-[#E3EBE6]" />
          <span className="text-[11px] text-[#7B8E83]">or browse discreetly</span>
          <div className="flex-1 h-px bg-[#E3EBE6]" />
        </div>

        <button
          type="button"
          onClick={() => {
            setUser({ ...user, name: 'Guest Visitor', lga: 'Gusau' });
            navigate('home');
          }}
          className="w-full h-[44px] rounded-2xl bg-[#F1F8F4] border border-[#CFE4D7] text-[#0F6E42] text-[12.5px] font-semibold hover:bg-[#E4F3EA] transition-colors cursor-pointer"
        >
          Continue as Anonymous Guest
        </button>

        <div className="mt-6 rounded-2xl bg-[#F5F8F6] p-3.5 text-[11px] text-[#55695E] leading-relaxed">
          Your privacy is respected. SafeZam never shares your reading history or helpline calls without permission.
        </div>

        <div className="mt-auto pt-5 text-center text-[12px] text-[#55695E]">
          New to SafeZam?{' '}
          <button
            type="button"
            onClick={() => navigate('signup')}
            className="font-semibold text-[#0F6E42] hover:underline cursor-pointer"
          >
            Create an account
          </button>
        </div>
      </div>
    );
  }

  // ---------------- SCREEN 04: SIGN UP ----------------
  if (screen === 'signup') {
    const strength =
      signupPass.length === 0 ? 0 : signupPass.length < 5 ? 1 : signupPass.length < 8 ? 2 : 3;

    const handleSignup = (e: React.FormEvent) => {
      e.preventDefault();
      setUser({
        name: signupName.trim() || 'Ibrahim Musa',
        role: signupRole,
        lga: signupLga,
        email: signupContact.trim() || 'ibrahim.musa@zamfara.ng',
      });
      navigate('home');
    };

    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-3 pb-6 overflow-y-auto phone-scroll">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={() => navigate('login')}
            className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
            aria-label="Back to login"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#55695E]">Zamfara State · Free</span>
        </div>

        <h1 className="text-[20px] font-bold text-[#102018] leading-tight">Create account</h1>
        <p className="text-[12px] text-[#55695E] mt-1 mb-4">
          Tailor prevention tips and local care centres to your area.
        </p>

        <form onSubmit={handleSignup} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-medium text-[#2C4035] mb-1">Full name (or nickname)</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#7B8E83] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="e.g. Amina Bello"
                className="w-full h-[44px] pl-9 pr-3 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#2C4035] mb-1">I am joining as</label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F5F8F6] rounded-xl border border-[#DCE5DF]">
              {(['Youth / Student', 'Parent / Guardian', 'Educator / Leader'] as const).map((r) => {
                const short = r.split(' / ')[0];
                const active = signupRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSignupRole(r)}
                    className={`h-[34px] rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-[#0F6E42] text-white' : 'text-[#55695E] hover:text-[#102018]'
                    }`}
                  >
                    {short}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#2C4035] mb-1">
              Local Government Area (Zamfara)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#7B8E83] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={signupLga}
                onChange={(e) => setSignupLga(e.target.value)}
                className="w-full h-[44px] pl-9 pr-3 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white"
              >
                {ZAMFARA_LGAS.map((lga) => (
                  <option key={lga} value={lga}>
                    {lga} LGA
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#2C4035] mb-1">Phone number or email</label>
            <input
              type="text"
              value={signupContact}
              onChange={(e) => setSignupContact(e.target.value)}
              placeholder="0803 000 0000"
              className="w-full h-[44px] px-3.5 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#2C4035] mb-1">Create password</label>
            <input
              type="password"
              value={signupPass}
              onChange={(e) => setSignupPass(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full h-[44px] px-3.5 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white"
            />
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              {[1, 2, 3].map((lvl) => (
                <div
                  key={lvl}
                  className={`h-1 rounded-full ${
                    strength >= lvl
                      ? strength === 3
                        ? 'bg-[#0F6E42]'
                        : strength === 2
                          ? 'bg-[#C88A1E]'
                          : 'bg-[#B42318]'
                      : 'bg-[#E3EBE6]'
                  }`}
                />
              ))}
            </div>
            <p className="text-[10px] text-[#7B8E83] mt-1">
              {strength === 0
                ? 'Choose a memorable private password'
                : strength === 1
                  ? 'Weak — add more characters'
                  : strength === 2
                    ? 'Fair — almost strong'
                    : 'Strong password'}
            </p>
          </div>

          <button
            type="submit"
            className={`w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold hover:bg-[#094A2C] active:scale-[0.98] transition-all cursor-pointer mt-1 ${hs}`}
          >
            Create Free Account
          </button>
        </form>

        <p className="text-center text-[11.5px] text-[#55695E] mt-4">
          Already registered?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="font-semibold text-[#0F6E42] hover:underline cursor-pointer"
          >
            Sign in
          </button>
        </p>
      </div>
    );
  }

  // ---------------- SCREEN 05: FORGOT PASSWORD ----------------
  if (screen === 'forgot-password') {
    return (
      <div className="flex-1 flex flex-col bg-white px-5 pt-4 pb-6 overflow-y-auto phone-scroll">
        <button
          type="button"
          onClick={() => navigate('login')}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer mb-6"
          aria-label="Back to login"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-[#E4F3EA] text-[#0F6E42] flex items-center justify-center mb-5">
          {resetStep === 'done' ? <CheckCircle2 className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
        </div>

        {resetStep === 'input' && (
          <>
            <h1 className="text-[21px] font-bold text-[#102018] leading-tight">Reset password</h1>
            <p className="text-[12.5px] text-[#55695E] leading-relaxed mt-2 mb-6">
              Enter the phone number or email linked to your SafeZam profile. We will send a private 4-digit recovery code.
            </p>

            <label className="block text-[11.5px] font-medium text-[#2C4035] mb-1.5">
              Phone number or email
            </label>
            <input
              type="text"
              value={resetContact}
              onChange={(e) => setResetContact(e.target.value)}
              className="w-full h-[46px] px-3.5 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white mb-5"
            />

            <button
              type="button"
              onClick={() => setResetStep('otp')}
              className={`w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold hover:bg-[#094A2C] transition-colors cursor-pointer ${hs}`}
            >
              Send Verification Code
            </button>
          </>
        )}

        {resetStep === 'otp' && (
          <>
            <h1 className="text-[21px] font-bold text-[#102018] leading-tight">Enter 4-digit code</h1>
            <p className="text-[12.5px] text-[#55695E] leading-relaxed mt-2 mb-5">
              We sent a private code to <span className="font-medium text-[#102018]">{resetContact}</span>.
            </p>

            <div className="grid grid-cols-4 gap-2.5 mb-5">
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={otpDigits[idx] || ''}
                  onChange={(e) => {
                    const chars = otpDigits.padEnd(4, ' ').split('');
                    chars[idx] = e.target.value.slice(-1);
                    setOtpDigits(chars.join('').trim());
                  }}
                  className="h-[54px] text-center font-mono text-[20px] font-semibold rounded-2xl bg-[#F5F8F6] border border-[#0F6E42]/40 text-[#102018] focus:outline-none focus:border-[#0F6E42] focus:bg-white"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setResetStep('done')}
              className="w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold hover:bg-[#094A2C] transition-colors cursor-pointer"
            >
              Verify &amp; Reset Password
            </button>
            <button
              type="button"
              onClick={() => setResetStep('input')}
              className="w-full text-center text-[12px] text-[#55695E] mt-3 py-2 cursor-pointer"
            >
              Use a different phone or email
            </button>
          </>
        )}

        {resetStep === 'done' && (
          <>
            <h1 className="text-[21px] font-bold text-[#102018] leading-tight">Recovery link sent</h1>
            <p className="text-[12.5px] text-[#55695E] leading-relaxed mt-2 mb-6">
              Your verification succeeded. You can now sign back in safely and set a fresh password.
            </p>
            <button
              type="button"
              onClick={() => {
                setResetStep('input');
                navigate('login');
              }}
              className="w-full h-[48px] rounded-2xl bg-[#0F6E42] text-white text-[13.5px] font-semibold hover:bg-[#094A2C] transition-colors cursor-pointer"
            >
              Return to Sign In
            </button>
          </>
        )}

        <div className="mt-auto pt-6 text-center text-[11px] text-[#7B8E83]">
          Need immediate help instead?{' '}
          <button
            type="button"
            onClick={() => navigate('support')}
            className="text-[#0F6E42] font-medium hover:underline cursor-pointer"
          >
            Open helplines
          </button>
        </div>
      </div>
    );
  }

  // ---------------- CORE APP SCREENS (WITH BOTTOM NAV) ----------------
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F5F8F6] relative">
      {/* Subtle in-phone toast feedback */}
      {toast && (
        <div className="absolute top-3 left-4 right-4 z-50 rounded-xl bg-[#102018] text-white px-3.5 py-2.5 text-[11.5px] font-medium flex items-center justify-between shadow-lg">
          <span>{toast}</span>
          <Check className="w-3.5 h-3.5 text-[#7DE0AE]" />
        </div>
      )}

      {/* ==================== SCREEN 06: HOME DASHBOARD ==================== */}
      {screen === 'home' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          {/* Header greeting */}
          <div className="bg-white px-4 pt-3 pb-4 border-b border-[#E5EDE8]">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div>
                <p className="text-[11px] font-medium text-[#55695E]">
                  Sannu da zuwa · {user.lga}, Zamfara
                </p>
                <h1 className="text-[19px] font-bold text-[#102018] leading-tight">
                  Welcome, {firstName}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                aria-label="Open profile summary"
                className="w-10 h-10 rounded-full bg-[#E4F3EA] text-[#0F6E42] font-semibold text-[13px] flex items-center justify-center hover:bg-[#D5ECDE] cursor-pointer shrink-0"
              >
                {firstName.slice(0, 1).toUpperCase()}
              </button>
            </div>

            {/* Live Search Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#7B8E83] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={homeQuery}
                onChange={(e) => setHomeQuery(e.target.value)}
                placeholder="Search risks, articles, Gusau clinics..."
                className="w-full h-[42px] pl-10 pr-8 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[12px] text-[#102018] placeholder:text-[#7B8E83] focus:outline-none focus:border-[#0F6E42] focus:bg-white transition-colors"
              />
              {homeQuery && (
                <button
                  type="button"
                  onClick={() => setHomeQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#55695E] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Inline live search dropdown */}
            {homeQuery.trim() !== '' && (
              <div className="mt-2 rounded-xl border border-[#DCE5DF] bg-white divide-y divide-[#EEF3F0] overflow-hidden">
                {searchResults.length > 0 ? (
                  searchResults.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setHomeQuery('');
                        if (item.article) {
                          setActiveArticle(item.article);
                        }
                        navigate(item.target);
                      }}
                      className="w-full text-left px-3 py-2.5 hover:bg-[#F5F8F6] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[12px] font-medium text-[#102018] truncate">{item.label}</p>
                        <p className="text-[10px] text-[#55695E]">{item.meta}</p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-[#7B8E83] shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-3 text-[11.5px] text-[#55695E]">
                    No exact match. Try “Tramadol”, “WAEC”, or “Gusau”.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="px-4 pt-4 space-y-5">
            {/* Hero Zamfara Hope Banner */}
            <button
              type="button"
              onClick={() => navigate('prevention')}
              className={`w-full text-left rounded-[22px] overflow-hidden relative aspect-[16/9] bg-[#094A2C] cursor-pointer group block ${hs}`}
            >
              <SafeImage
                src={ASSETS.homeBannerZamfara}
                alt="Sunrise over Zamfara hills and hopeful youths walking forward"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                fallbackLabel="Drug-Free Zamfara Initiative"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062917]/90 via-[#062917]/35 to-transparent flex flex-col justify-end p-4">
                <p className="text-[10px] font-medium text-[#C5EBD4]">
                  SDG 3 · Good Health &amp; Well-being
                </p>
                <h2 className="text-[15.5px] font-bold text-white leading-snug mt-0.5">
                  Together for a Drug-Free Zamfara
                </h2>
                <p className="text-[11px] text-white/85 mt-1 flex items-center gap-1">
                  <span>{completedHabits.length} of {PREVENTION_HABITS.length} daily habits checked</span>
                  <ArrowRight className="w-3 h-3" />
                </p>
              </div>
            </button>

            {/* Quick Access Grid */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-[13px] font-semibold text-[#102018]">Explore modules</h3>
                <button
                  type="button"
                  onClick={() => navigate('nav-map')}
                  className="text-[11px] font-medium text-[#0F6E42] cursor-pointer"
                >
                  View map
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    id: 'risks' as ScreenId,
                    title: 'Substance Risks',
                    sub: 'Facts & warning signs',
                    icon: ShieldAlert,
                    tint: 'bg-[#F8EFEA] text-[#9A4218]',
                  },
                  {
                    id: 'prevention' as ScreenId,
                    title: 'Prevention Tips',
                    sub: 'Saying no & routines',
                    icon: Shield,
                    tint: 'bg-[#E4F3EA] text-[#0F6E42]',
                  },
                  {
                    id: 'resources' as ScreenId,
                    title: 'Zamfara Centres',
                    sub: 'Clinics across 14 LGAs',
                    icon: Building2,
                    tint: 'bg-[#E8F1F4] text-[#175B70]',
                  },
                  {
                    id: 'support' as ScreenId,
                    title: 'Help & Support',
                    sub: '24/7 confidential care',
                    icon: HeartHandshake,
                    tint: 'bg-[#E4F3EA] text-[#094A2C]',
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => navigate(card.id)}
                      className={`text-left bg-white rounded-2xl p-3.5 border border-[#E2EAE5] hover:border-[#0F6E42]/45 transition-colors cursor-pointer ${hs}`}
                    >
                      <div className={`w-9 h-9 rounded-xl ${card.tint} flex items-center justify-center mb-2.5`}>
                        <Icon className="w-[18px] h-[18px]" />
                      </div>
                      <p className="text-[12.5px] font-semibold text-[#102018] leading-tight">
                        {card.title}
                      </p>
                      <p className="text-[10.5px] text-[#55695E] mt-0.5 leading-snug">
                        {card.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Educational Cards Horizontal Scroll */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-[13px] font-semibold text-[#102018]">Featured guides</h3>
                <button
                  type="button"
                  onClick={() => navigate('learn')}
                  className="text-[11px] font-medium text-[#0F6E42] cursor-pointer"
                >
                  See all
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto phone-scroll -mx-4 px-4 pb-1">
                {ARTICLES.slice(0, 3).map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => {
                      setActiveArticle(art);
                      setQuizChoice(null);
                      navigate('learn');
                    }}
                    className="w-[210px] shrink-0 text-left bg-white rounded-2xl border border-[#E2EAE5] overflow-hidden hover:border-[#0F6E42]/45 transition-colors cursor-pointer"
                  >
                    <div className="h-[104px] bg-[#EDF7F1] overflow-hidden">
                      {art.image && (
                        <SafeImage
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] text-[#55695E]">
                        {art.category} · {art.readTime}
                      </p>
                      <p className="text-[12px] font-semibold text-[#102018] leading-snug mt-1 line-clamp-2">
                        {art.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Daily Prevention Tip */}
            <section className="bg-white rounded-2xl border border-[#E2EAE5] p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10.5px] font-medium text-[#0F6E42]">
                    Today’s prevention tip
                  </p>
                  <p className="text-[12.5px] font-semibold text-[#102018] mt-1 leading-snug">
                    {PREVENTION_HABITS[0].title}
                  </p>
                  <p className="text-[11px] text-[#55695E] mt-1 leading-relaxed">
                    {PREVENTION_HABITS[0].detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleHabit(PREVENTION_HABITS[0].id);
                    triggerToast('Daily habit updated');
                  }}
                  aria-label="Toggle daily tip complete"
                  className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center border transition-colors cursor-pointer ${
                    completedHabits.includes(PREVENTION_HABITS[0].id)
                      ? 'bg-[#0F6E42] border-[#0F6E42] text-white'
                      : 'bg-[#F5F8F6] border-[#DCE5DF] text-[#55695E]'
                  }`}
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Quick Support Card */}
            <section className="rounded-2xl bg-[#094A2C] text-white p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10.5px] text-[#BEE9CF] font-medium">Confidential · 24/7 Free</p>
                <p className="text-[13px] font-semibold leading-snug mt-0.5">
                  Need someone safe to talk to?
                </p>
                <p className="text-[11px] font-mono tabular-nums text-white/80 mt-0.5">
                  0800-1020-3040
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('support')}
                className="px-3.5 h-[38px] rounded-xl bg-white text-[#094A2C] text-[11.5px] font-semibold shrink-0 hover:bg-[#E4F3EA] transition-colors cursor-pointer"
              >
                Get Help
              </button>
            </section>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 07: LEARN & EDUCATION ==================== */}
      {screen === 'learn' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3 border-b border-[#E5EDE8] sticky top-0 z-10">
            <h1 className="text-[18px] font-bold text-[#102018]">Learn &amp; Education</h1>
            <p className="text-[11.5px] text-[#55695E] mt-0.5">
              Trusted guides for Zamfara youths, students, and families
            </p>
            <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll mt-3 -mx-4 px-4">
              {(['All', 'Youth', 'Students', 'Parents', 'Health', 'Saved'] as const).map((cat) => {
                const active = learnCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setLearnCategory(cat)}
                    className={`px-3 h-[32px] rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F6E42] text-white'
                        : 'bg-[#F1F5F2] text-[#2C4035] hover:bg-[#E4F3EA]'
                    }`}
                  >
                    {cat === 'Saved' ? `Saved (${bookmarkedIds.length})` : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-4 pt-4 space-y-3">
            {/* Link banner to Substance Risks */}
            <button
              type="button"
              onClick={() => navigate('risks')}
              className={`w-full text-left bg-[#E4F3EA] rounded-2xl p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#D7ECDF] transition-colors ${hs}`}
            >
              <div>
                <p className="text-[10.5px] font-medium text-[#0F6E42]">Quick Reference</p>
                <p className="text-[12.5px] font-semibold text-[#094A2C]">
                  Explore Drug Abuse Risks &amp; Myths
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#0F6E42] shrink-0" />
            </button>

            {filteredArticles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E2EAE5] p-6 text-center">
                <p className="text-[12.5px] font-semibold text-[#102018]">No saved guides yet</p>
                <p className="text-[11px] text-[#55695E] mt-1">
                  Tap the bookmark icon on any guide to save it for offline reading.
                </p>
              </div>
            ) : (
              filteredArticles.map((art, index) => {
                const isSaved = bookmarkedIds.includes(art.id);
                const isFeatured = index === 0 && learnCategory === 'All';

                if (isFeatured) {
                  return (
                    <div
                      key={art.id}
                      className="bg-white rounded-2xl border border-[#E2EAE5] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveArticle(art);
                          setQuizChoice(null);
                        }}
                        className="w-full text-left cursor-pointer block"
                      >
                        <div className="aspect-[16/10] bg-[#EDF7F1] overflow-hidden">
                          {art.image && (
                            <SafeImage
                              src={art.image}
                              alt={art.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="p-3.5 pb-2">
                          <p className="text-[10.5px] text-[#55695E]">
                            Featured · {art.category} · {art.readTime}
                          </p>
                          <h2 className="text-[14.5px] font-semibold text-[#102018] leading-snug mt-1">
                            {art.title}
                          </h2>
                          <p className="text-[11.5px] text-[#55695E] leading-relaxed mt-1">
                            {art.summary}
                          </p>
                        </div>
                      </button>
                      <div className="px-3.5 pb-3 pt-1 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveArticle(art);
                            setQuizChoice(null);
                          }}
                          className="text-[11.5px] font-semibold text-[#0F6E42] flex items-center gap-1 cursor-pointer"
                        >
                          <span>Read lesson</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            toggleBookmark(art.id);
                            triggerToast(isSaved ? 'Removed from saved' : 'Saved guide');
                          }}
                          aria-label="Bookmark article"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#55695E] hover:bg-[#F1F8F4] cursor-pointer"
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? 'fill-[#0F6E42] text-[#0F6E42]' : ''}`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={art.id}
                    className="bg-white rounded-2xl border border-[#E2EAE5] p-3 flex gap-3 items-start"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticle(art);
                        setQuizChoice(null);
                      }}
                      className="flex gap-3 flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div className="w-[74px] h-[74px] rounded-xl overflow-hidden bg-[#EDF7F1] shrink-0">
                        {art.image && (
                          <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] text-[#55695E]">
                          {art.category} · {art.readTime}
                        </p>
                        <h3 className="text-[12.5px] font-semibold text-[#102018] leading-snug mt-0.5 line-clamp-2">
                          {art.title}
                        </h3>
                        <p className="text-[10.5px] text-[#55695E] mt-1 line-clamp-1">{art.summary}</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleBookmark(art.id);
                        triggerToast(isSaved ? 'Removed from saved' : 'Saved guide');
                      }}
                      aria-label="Bookmark article"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#55695E] hover:bg-[#F1F8F4] shrink-0 cursor-pointer"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-[#0F6E42] text-[#0F6E42]' : ''}`}
                      />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ==================== SCREEN 08: DRUG ABUSE RISKS ==================== */}
      {screen === 'risks' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3 border-b border-[#E5EDE8] sticky top-0 z-10">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goBack}
                className="w-9 h-9 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-[17px] font-bold text-[#102018] leading-tight">Drug Abuse Risks</h1>
                <p className="text-[11px] text-[#55695E]">Honest health facts · Non-judgmental guide</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll mt-3 -mx-4 px-4">
              {SUBSTANCE_RISKS.map((sub) => {
                const active = sub.id === activeSubstance.id;
                const label = sub.name.split(' ')[0];
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedSubstanceId(sub.id)}
                    className={`px-3 h-[32px] rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F6E42] text-white'
                        : 'bg-[#F1F5F2] text-[#2C4035] hover:bg-[#E4F3EA]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-4 pt-4 space-y-3.5">
            {/* Substance Overview */}
            <div className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
              <div className="flex items-center justify-between gap-2 text-[10.5px] font-medium">
                <span className="text-[#55695E]">{activeSubstance.localNote}</span>
                <span className="text-[#9A4218] flex items-center gap-1 shrink-0">
                  <AlertTriangle className="w-3 h-3" />
                  {activeSubstance.riskLevel}
                </span>
              </div>
              <h2 className="text-[16.5px] font-bold text-[#102018] mt-1">
                {activeSubstance.name}
              </h2>
              <p className="text-[12px] text-[#55695E] leading-relaxed mt-1.5">
                {activeSubstance.summary}
              </p>

              {/* Impact Dimension Tabs */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-[#F5F8F6] rounded-xl mt-4">
                {(['physical', 'mental', 'academic', 'social'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setImpactTab(tab)}
                    className={`h-[30px] rounded-lg text-[10.5px] font-medium capitalize transition-colors cursor-pointer ${
                      impactTab === tab ? 'bg-white text-[#0F6E42] shadow-xs' : 'text-[#55695E]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <ul className="mt-3 space-y-2">
                {activeSubstance.impacts[impactTab].map((point, i) => (
                  <li key={i} className="text-[11.5px] text-[#2C4035] leading-snug flex gap-2">
                    <span className="font-mono text-[10px] text-[#0F6E42] font-semibold mt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Myth vs Fact interactive toggle */}
            <div className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] font-semibold text-[#0F6E42]">
                  {revealedMyth[activeSubstance.id] ? 'Verified Medical Fact' : 'Common Community Myth'}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedMyth((prev) => ({
                      ...prev,
                      [activeSubstance.id]: !prev[activeSubstance.id],
                    }))
                  }
                  className="text-[11px] font-medium text-[#0F6E42] flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{revealedMyth[activeSubstance.id] ? 'Show myth' : 'Reveal fact'}</span>
                </button>
              </div>
              <p className="text-[12px] leading-relaxed text-[#102018]">
                {revealedMyth[activeSubstance.id] ? activeSubstance.fact : activeSubstance.myth}
              </p>
            </div>

            {/* Warning Signs */}
            <div className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
              <h3 className="text-[12.5px] font-semibold text-[#102018] mb-2">
                Early signs to watch for kindly
              </h3>
              <ul className="space-y-1.5">
                {activeSubstance.warningSigns.map((sign, i) => (
                  <li key={i} className="text-[11.5px] text-[#55695E] leading-snug">
                    — {sign}
                  </li>
                ))}
              </ul>
            </div>

            {/* Non-judgmental Support CTA */}
            <div className="bg-[#E4F3EA] rounded-2xl p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold text-[#094A2C]">
                  Recovery is always possible
                </p>
                <p className="text-[10.5px] text-[#2C4035] mt-0.5">
                  Speak privately with a Zamfara counsellor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('support')}
                className={`px-3 h-[36px] rounded-xl bg-[#0F6E42] text-white text-[11px] font-semibold shrink-0 cursor-pointer ${hs}`}
              >
                Get Support
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 09: PREVENTION TIPS ==================== */}
      {screen === 'prevention' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3.5 border-b border-[#E5EDE8] sticky top-0 z-10">
            <h1 className="text-[18px] font-bold text-[#102018]">Prevention Tips</h1>
            <p className="text-[11.5px] text-[#55695E] mt-0.5">
              Practical habits &amp; refusal scripts for everyday life
            </p>
          </div>

          <div className="px-4 pt-4 space-y-4">
            {/* Daily Pledge Progress */}
            <div className="bg-[#0F6E42] text-white rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10.5px] text-[#CBEED8]">Daily Wellness Pledge</p>
                  <p className="text-[16px] font-bold mt-0.5 tabular-nums">
                    {completedHabits.length} of {PREVENTION_HABITS.length} completed
                  </p>
                </div>
                <span className="text-[18px] font-bold tabular-nums text-[#BEE9CF]">
                  {Math.round((completedHabits.length / PREVENTION_HABITS.length) * 100)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/20 overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${(completedHabits.length / PREVENTION_HABITS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Interactive "How to Say No" Scenario Card */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[13px] font-semibold text-[#102018]">How to say no</h2>
                <span className="text-[10.5px] text-[#55695E] tabular-nums">
                  {scriptIndex + 1} / {REFUSAL_SCRIPTS.length}
                </span>
              </div>
              <div className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
                <p className="text-[10.5px] text-[#0F6E42] font-medium">
                  {REFUSAL_SCRIPTS[scriptIndex].situation} · {REFUSAL_SCRIPTS[scriptIndex].setting}
                </p>
                <p className="text-[12px] text-[#55695E] italic mt-2 leading-relaxed">
                  {REFUSAL_SCRIPTS[scriptIndex].prompt}
                </p>
                <div className="h-px bg-[#EEF3F0] my-3" />
                <p className="text-[10.5px] font-semibold text-[#102018]">Calm response</p>
                <p className="text-[12.5px] font-medium text-[#094A2C] mt-1 leading-relaxed">
                  {REFUSAL_SCRIPTS[scriptIndex].calmResponse}
                </p>
                <p className="text-[10.5px] text-[#55695E] mt-2 leading-snug">
                  Next move: {REFUSAL_SCRIPTS[scriptIndex].exitMove}
                </p>
                <div className="flex items-center justify-between mt-3.5 pt-2 border-t border-[#F0F4F1]">
                  <button
                    type="button"
                    onClick={() =>
                      setScriptIndex((i) => (i - 1 + REFUSAL_SCRIPTS.length) % REFUSAL_SCRIPTS.length)
                    }
                    className="text-[11px] font-medium text-[#55695E] hover:text-[#102018] py-1 cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setScriptIndex((i) => (i + 1) % REFUSAL_SCRIPTS.length)}
                    className="text-[11px] font-semibold text-[#0F6E42] flex items-center gap-1 py-1 cursor-pointer"
                  >
                    <span>Next scenario</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </section>

            {/* Daily Habits Checklist */}
            <section>
              <h2 className="text-[13px] font-semibold text-[#102018] mb-2">Protective daily habits</h2>
              <div className="bg-white rounded-2xl border border-[#E2EAE5] divide-y divide-[#EEF3F0]">
                {PREVENTION_HABITS.map((habit) => {
                  const done = completedHabits.includes(habit.id);
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      onClick={() => toggleHabit(habit.id)}
                      className="w-full text-left p-3.5 flex items-start gap-3 hover:bg-[#F9FBFA] transition-colors cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                          done
                            ? 'bg-[#0F6E42] border-[#0F6E42] text-white'
                            : 'border-[#BFD0C6] bg-white'
                        }`}
                      >
                        {done && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-[12px] font-semibold leading-snug ${
                            done ? 'line-through text-[#7B8E83]' : 'text-[#102018]'
                          }`}
                        >
                          {habit.title}
                        </p>
                        <p className="text-[10.5px] text-[#55695E] mt-0.5 leading-snug">
                          {habit.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Healthy Community Circles in Zamfara */}
            <section>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[13px] font-semibold text-[#102018]">Positive circles in Zamfara</h2>
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="text-[11px] font-medium text-[#0F6E42] cursor-pointer"
                >
                  All centres
                </button>
              </div>
              <div className="bg-white rounded-2xl border border-[#E2EAE5] divide-y divide-[#EEF3F0]">
                {COMMUNITY_ACTIVITIES.map((act, i) => (
                  <div key={i} className="p-3.5">
                    <p className="text-[12px] font-semibold text-[#102018]">{act.title}</p>
                    <p className="text-[10.5px] text-[#55695E] mt-0.5">
                      {act.location} · {act.schedule}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 10: HELP & SUPPORT ==================== */}
      {screen === 'support' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3.5 border-b border-[#E5EDE8] sticky top-0 z-10">
            <h1 className="text-[18px] font-bold text-[#102018]">Help &amp; Support</h1>
            <p className="text-[11.5px] text-[#55695E] mt-0.5">
              Private, compassionate care — no judgment, no stigma
            </p>
          </div>

          <div className="px-4 pt-4 space-y-4">
            {/* Reassurance strip */}
            <div className="bg-[#E4F3EA] rounded-2xl p-3.5">
              <p className="text-[12px] font-semibold text-[#094A2C]">
                Reaching out is a sign of strength
              </p>
              <p className="text-[11px] text-[#2C4035] mt-1 leading-relaxed">
                Whether you are asking for yourself, a friend, or your child, trained listeners are ready in English and Hausa.
              </p>
            </div>

            {/* Helplines */}
            <section className="space-y-2.5">
              <h2 className="text-[13px] font-semibold text-[#102018]">Confidential helplines</h2>
              {HELPLINES.map((line) => (
                <div
                  key={line.id}
                  className="bg-white rounded-2xl border border-[#E2EAE5] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#55695E]">
                        {line.availability} · {line.scope}
                      </p>
                      <h3 className="text-[13px] font-semibold text-[#102018] mt-0.5">
                        {line.name}
                      </h3>
                      <p className="text-[14px] font-mono font-semibold tabular-nums text-[#0F6E42] mt-1">
                        {line.number}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveHelpline(line)}
                      className={`h-[36px] px-3 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        line.urgent
                          ? 'bg-[#0F6E42] text-white hover:bg-[#094A2C]'
                          : 'bg-[#F1F8F4] text-[#0F6E42] hover:bg-[#E4F3EA]'
                      } ${hs}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-[#55695E] mt-2 leading-snug">{line.note}</p>
                </div>
              ))}
            </section>

            {/* Link to Zamfara In-Person Resources */}
            <button
              type="button"
              onClick={() => navigate('resources')}
              className={`w-full text-left bg-white rounded-2xl border border-[#0F6E42]/35 p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F5FAF7] ${hs}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E4F3EA] text-[#0F6E42] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#102018]">
                    Find a Zamfara clinic near you
                  </p>
                  <p className="text-[10.5px] text-[#55695E]">
                    Gusau, Kaura Namoda, Talata Mafara &amp; more
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#0F6E42] shrink-0" />
            </button>

            {/* 2-minute Private Self-Check */}
            <section className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
              <h2 className="text-[13px] font-semibold text-[#102018]">Private self-check</h2>
              <p className="text-[11px] text-[#55695E] mt-0.5 mb-3">
                Not a diagnosis — stored nowhere. Tap yes to any that fit.
              </p>
              <div className="space-y-2">
                {SELF_CHECK_QUESTIONS.map((q) => {
                  const checked = !!selfCheckAnswers[q.id];
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setSelfCheckAnswers((p) => ({ ...p, [q.id]: !p[q.id] }));
                        setShowSelfCheckResult(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl border text-[11px] leading-snug flex items-start gap-2.5 cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#F1F8F4] border-[#0F6E42] text-[#094A2C]'
                          : 'bg-[#FAFBF9] border-[#E2EAE5] text-[#2C4035]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border ${
                          checked ? 'bg-[#0F6E42] border-[#0F6E42] text-white' : 'border-[#BFD0C6]'
                        }`}
                      >
                        {checked && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                      </span>
                      <span>{q.text}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setShowSelfCheckResult(true)}
                className="w-full h-[38px] rounded-xl bg-[#F1F8F4] text-[#0F6E42] text-[11.5px] font-semibold mt-3 hover:bg-[#E4F3EA] cursor-pointer"
              >
                View Supportive Guidance
              </button>
              {showSelfCheckResult && (
                <div className="mt-3 p-3 rounded-xl bg-[#F5F8F6] text-[11px] text-[#2C4035] leading-relaxed">
                  {Object.values(selfCheckAnswers).filter(Boolean).length === 0
                    ? 'You are doing great staying mindful. Keep exploring our daily prevention habits and refusal scripts.'
                    : 'Thank you for checking in honestly. Speaking calmly with a counsellor on 0800-1020-3040 or visiting FMC Gusau’s behavioural health unit can give you private, practical next steps.'}
                </div>
              )}
            </section>

            {/* Anonymous Question Form */}
            <section className="bg-white rounded-2xl border border-[#E2EAE5] p-4">
              <div className="flex items-center gap-2 mb-1">
                <MessageSquareHeart className="w-4 h-4 text-[#0F6E42]" />
                <h2 className="text-[13px] font-semibold text-[#102018]">Ask anonymously</h2>
              </div>
              <p className="text-[11px] text-[#55695E] mb-2.5">
                No name required. Our prototype simulates a private desk submission.
              </p>
              {anonSubmitted ? (
                <div className="p-3 rounded-xl bg-[#E4F3EA] text-[#094A2C] text-[11.5px]">
                  <p className="font-semibold">Message received privately</p>
                  <p className="mt-0.5 text-[11px]">
                    Reference code: <span className="font-mono">ZM-4082</span>. For urgent needs, dial 0800-1020-3040.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAnonSubmitted(false);
                      setAnonQuestion('');
                    }}
                    className="text-[11px] font-semibold underline mt-2 cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!anonQuestion.trim()) return;
                    setAnonSubmitted(true);
                    triggerToast('Anonymous note logged');
                  }}
                >
                  <textarea
                    rows={3}
                    value={anonQuestion}
                    onChange={(e) => setAnonQuestion(e.target.value)}
                    placeholder="Ask about a symptom, helping a sibling, or clinic hours..."
                    className="w-full p-3 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[11.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full h-[40px] rounded-xl bg-[#0F6E42] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 mt-2 hover:bg-[#094A2C] cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Privately</span>
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      )}

      {/* ==================== SCREEN 11: ZAMFARA RESOURCES ==================== */}
      {screen === 'resources' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3 border-b border-[#E5EDE8] sticky top-0 z-10">
            <div className="flex items-center gap-2 mb-2.5">
              <button
                type="button"
                onClick={goBack}
                className="w-9 h-9 -ml-2 rounded-full flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-[17px] font-bold text-[#102018] leading-tight">
                  Zamfara Resources
                </h1>
                <p className="text-[11px] text-[#55695E]">
                  Verified health centres &amp; counselling desks
                </p>
              </div>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#7B8E83] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={resourceQuery}
                onChange={(e) => setResourceQuery(e.target.value)}
                placeholder="Search hospital, town, or service..."
                className="w-full h-[38px] pl-9 pr-3 rounded-xl bg-[#F5F8F6] border border-[#DCE5DF] text-[11.5px] text-[#102018] focus:outline-none focus:border-[#0F6E42]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll mt-2.5 -mx-4 px-4">
              {['All LGAs', 'Gusau', 'Kaura Namoda', 'Talata Mafara', 'Anka', 'Tsafe', 'Bungudu'].map(
                (lga) => (
                  <button
                    key={lga}
                    type="button"
                    onClick={() => setResourceLga(lga)}
                    className={`px-2.5 h-[29px] rounded-lg text-[10.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      resourceLga === lga
                        ? 'bg-[#0F6E42] text-white'
                        : 'bg-[#F1F5F2] text-[#2C4035]'
                    }`}
                  >
                    {lga}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="px-4 pt-3.5 space-y-3">
            {/* Illustrated clinic banner */}
            <div className="rounded-2xl overflow-hidden border border-[#DCE5DF] aspect-[16/8.2] relative bg-[#EDF7F1]">
              <SafeImage
                src={ASSETS.zamfaraClinicCare}
                alt="Welcoming community clinic in Gusau, Zamfara State"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09321E]/85 via-transparent to-transparent flex items-end p-3">
                <p className="text-[11px] font-medium text-white">
                  Showing {filteredResources.length} support locations across Zamfara State
                </p>
              </div>
            </div>

            {/* Type filter row */}
            <div className="flex items-center gap-2 text-[10.5px] overflow-x-auto phone-scroll">
              {['All', 'Hospital', 'Counselling', 'Rehabilitation', 'Youth Centre', 'Agency'].map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setResourceType(t)}
                    className={`whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                      resourceType === t
                        ? 'border-[#0F6E42] text-[#0F6E42] font-semibold'
                        : 'border-transparent text-[#55695E]'
                    }`}
                  >
                    {t}
                  </button>
                )
              )}
            </div>

            {filteredResources.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E2EAE5] p-5 text-center">
                <p className="text-[12px] font-semibold text-[#102018]">No matching centres</p>
                <button
                  type="button"
                  onClick={() => {
                    setResourceLga('All LGAs');
                    setResourceType('All');
                    setResourceQuery('');
                  }}
                  className="text-[11px] font-medium text-[#0F6E42] mt-1.5 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredResources.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => setActiveResource(res)}
                  className="w-full text-left bg-white rounded-2xl border border-[#E2EAE5] p-3.5 hover:border-[#0F6E42]/45 transition-colors cursor-pointer block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#0F6E42] font-medium">
                        {res.type} · {res.lga} LGA
                      </p>
                      <h3 className="text-[13px] font-semibold text-[#102018] leading-snug mt-0.5">
                        {res.name}
                      </h3>
                      <p className="text-[11px] text-[#55695E] mt-1">{res.address}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#7B8E83] mt-1 shrink-0" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#55695E] mt-2 pt-2 border-t border-[#F1F5F2]">
                    <Clock className="w-3 h-3 text-[#0F6E42] shrink-0" />
                    <span className="truncate">{res.hours}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== SCREEN 12: IN-APP USER NAVIGATION MAP ==================== */}
      {screen === 'nav-map' && (
        <div className="flex-1 min-h-0 overflow-y-auto phone-scroll pb-5">
          <div className="bg-white px-4 pt-3 pb-3.5 border-b border-[#E5EDE8] sticky top-0 z-10">
            <h1 className="text-[18px] font-bold text-[#102018]">User Navigation Map</h1>
            <p className="text-[11.5px] text-[#55695E] mt-0.5">
              Complete 14-screen flow architecture · Tap any screen
            </p>
          </div>

          <div className="px-4 pt-4 space-y-4">
            {(['Entry', 'Authentication', 'Core App', 'Care & Info'] as const).map((group, gIdx) => {
              const items = SCREENS.filter((s) => s.group === group);
              return (
                <div key={group} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-semibold text-[#0F6E42]">
                      0{gIdx + 1}. {group}
                    </p>
                    <span className="text-[10px] text-[#7B8E83] tabular-nums">
                      {items.length} screens
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E2EAE5] p-2.5 grid grid-cols-2 gap-2">
                    {items.map((item) => {
                      const isCurrent = item.id === 'nav-map';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => navigate(item.id)}
                          className={`text-left p-2.5 rounded-xl border transition-colors cursor-pointer ${
                            isCurrent
                              ? 'bg-[#E4F3EA] border-[#0F6E42] text-[#094A2C]'
                              : 'bg-[#FAFBF9] border-[#E2EAE5] hover:border-[#0F6E42]/50 text-[#102018]'
                          }`}
                        >
                          <p className="font-mono text-[9.5px] text-[#0F6E42] font-medium tabular-nums">
                            {item.code}
                          </p>
                          <p className="text-[11.5px] font-semibold leading-tight mt-0.5 truncate">
                            {item.shortTitle}
                          </p>
                          <p className="text-[9.5px] text-[#55695E] mt-1 truncate">
                            → {item.outgoing.length} link{item.outgoing.length === 1 ? '' : 's'}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  {gIdx < 3 && (
                    <div className="flex justify-center py-1" aria-hidden="true">
                      <div className="w-px h-3.5 bg-[#0F6E42]/40" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fixed Bottom Navigation */}
      <AndroidBottomNav active={screen} navigate={navigate} showHotspots={showHotspots} />

      {/* ==================== BOTTOM SHEETS / MODALS INSIDE PHONE ==================== */}
      {/* Profile quick drawer */}
      {profileOpen && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-5 pb-6 shadow-2xl">
            <div className="w-10 h-1 bg-[#D1DDD6] rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#E4F3EA] text-[#0F6E42] font-bold flex items-center justify-center">
                  {firstName.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#102018]">{user.name}</p>
                  <p className="text-[11px] text-[#55695E]">
                    {user.role} · {user.lga} LGA
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F1F5F2] flex items-center justify-center cursor-pointer"
                aria-label="Close profile"
              >
                <X className="w-4 h-4 text-[#2C4035]" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5 my-4 text-center">
              <div className="bg-[#F5F8F6] rounded-xl p-3">
                <p className="text-[17px] font-bold text-[#0F6E42] tabular-nums">
                  {completedHabits.length}/{PREVENTION_HABITS.length}
                </p>
                <p className="text-[10.5px] text-[#55695E]">Habits today</p>
              </div>
              <div className="bg-[#F5F8F6] rounded-xl p-3">
                <p className="text-[17px] font-bold text-[#0F6E42] tabular-nums">
                  {bookmarkedIds.length}
                </p>
                <p className="text-[10.5px] text-[#55695E]">Saved guides</p>
              </div>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('nav-map');
                }}
                className="w-full h-[42px] rounded-xl bg-[#F1F8F4] text-[#0F6E42] text-[12px] font-semibold cursor-pointer"
              >
                Open User Navigation Map
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate('login');
                }}
                className="w-full h-[42px] rounded-xl border border-[#DCE5DF] text-[#2C4035] text-[12px] font-medium cursor-pointer"
              >
                Sign out to Login Screen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Article Reader Bottom Sheet */}
      {activeArticle && screen === 'learn' && (
        <div className="absolute inset-0 z-40 bg-black/50 flex items-end">
          <div className="w-full max-h-[90%] bg-white rounded-t-[28px] flex flex-col overflow-hidden shadow-2xl">
            <div className="pt-2.5 pb-2 px-4 border-b border-[#EEF3F0] flex items-center justify-between shrink-0">
              <span className="text-[11px] font-medium text-[#55695E]">
                {activeArticle.category} · {activeArticle.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="w-8 h-8 rounded-full bg-[#F1F5F2] flex items-center justify-center cursor-pointer"
                aria-label="Close reader"
              >
                <X className="w-4 h-4 text-[#2C4035]" />
              </button>
            </div>
            <div className="overflow-y-auto phone-scroll p-4 space-y-3.5">
              {activeArticle.image && (
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#EDF7F1]">
                  <SafeImage
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h2 className="text-[16.5px] font-bold text-[#102018] leading-snug">
                {activeArticle.title}
              </h2>
              {activeArticle.paragraphs.map((p, i) => (
                <p key={i} className="text-[12px] text-[#2C4035] leading-[1.65]">
                  {p}
                </p>
              ))}

              <div className="bg-[#F1F8F4] rounded-2xl p-3.5">
                <p className="text-[11px] font-semibold text-[#094A2C] mb-1.5">Key takeaways</p>
                <ul className="space-y-1.5">
                  {activeArticle.takeaways.map((t, i) => (
                    <li key={i} className="text-[11px] text-[#2C4035] leading-snug flex gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0F6E42] shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mini Knowledge Check */}
              <div className="border border-[#DCE5DF] rounded-2xl p-3.5">
                <p className="text-[10.5px] font-semibold text-[#0F6E42] flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Quick check
                </p>
                <p className="text-[11.5px] font-semibold text-[#102018] mt-1">
                  {activeArticle.quiz.question}
                </p>
                <div className="space-y-1.5 mt-2.5">
                  {activeArticle.quiz.options.map((opt, idx) => {
                    const picked = quizChoice === idx;
                    const isRight = idx === activeArticle.quiz.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuizChoice(idx)}
                        className={`w-full text-left p-2.5 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                          quizChoice === null
                            ? 'border-[#DCE5DF] bg-[#FAFBF9] hover:border-[#0F6E42]'
                            : isRight
                              ? 'border-[#0F6E42] bg-[#E4F3EA] text-[#094A2C] font-medium'
                              : picked
                                ? 'border-[#D9826C] bg-[#FDF1EE] text-[#8E2B14]'
                                : 'border-[#EEF3F0] text-[#7B8E83]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizChoice !== null && (
                  <p className="text-[10.5px] text-[#2C4035] mt-2 leading-snug">
                    {activeArticle.quiz.explanation}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Helpline Call Confirmation Sheet */}
      {activeHelpline && screen === 'support' && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-5 pb-6 shadow-2xl">
            <div className="w-10 h-1 bg-[#D1DDD6] rounded-full mx-auto mb-4" />
            <p className="text-[11px] font-medium text-[#0F6E42]">Confidential Call Preview</p>
            <h3 className="text-[16px] font-bold text-[#102018] mt-0.5">{activeHelpline.name}</h3>
            <p className="text-[22px] font-mono font-bold tabular-nums text-[#0F6E42] mt-1.5">
              {activeHelpline.number}
            </p>
            <p className="text-[11.5px] text-[#55695E] mt-1.5 leading-relaxed">
              {activeHelpline.availability} · {activeHelpline.scope}. On an Android phone, tapping dial opens the native phone keypad directly.
            </p>
            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => handleCopyNumber(activeHelpline.number)}
                className="h-[44px] rounded-xl bg-[#F1F8F4] text-[#0F6E42] text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedPhone === activeHelpline.number ? 'Copied' : 'Copy number'}</span>
              </button>
              <a
                href={`tel:${activeHelpline.number.replace(/[^0-9+]/g, '')}`}
                onClick={() => triggerToast(`Opening dialer for ${activeHelpline.number}`)}
                className="h-[44px] rounded-xl bg-[#0F6E42] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Dial now</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => setActiveHelpline(null)}
              className="w-full text-center text-[11.5px] text-[#55695E] mt-3 py-1.5 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Facility Details Bottom Sheet */}
      {activeResource && screen === 'resources' && (
        <div className="absolute inset-0 z-40 bg-black/45 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-5 pb-6 shadow-2xl">
            <div className="w-10 h-1 bg-[#D1DDD6] rounded-full mx-auto mb-3.5" />
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10.5px] font-medium text-[#0F6E42]">
                  {activeResource.type} · {activeResource.lga} LGA
                </p>
                <h3 className="text-[15.5px] font-bold text-[#102018] leading-snug mt-0.5">
                  {activeResource.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="w-8 h-8 rounded-full bg-[#F1F5F2] flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close facility details"
              >
                <X className="w-4 h-4 text-[#2C4035]" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5 text-[11.5px] text-[#2C4035]">
              <p>{activeResource.address}</p>
              <p className="text-[#55695E]">Landmark: {activeResource.landmark}</p>
              <p className="text-[#55695E]">{activeResource.hours}</p>
              <p className="text-[#0F6E42] font-medium">{activeResource.costNote}</p>
            </div>

            <div className="mt-3.5 pt-3 border-t border-[#EEF3F0]">
              <p className="text-[11px] font-semibold text-[#102018] mb-1.5">Available services</p>
              <ul className="grid grid-cols-1 gap-1">
                {activeResource.services.map((srv, i) => (
                  <li key={i} className="text-[11px] text-[#2C4035] flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#0F6E42]" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => handleCopyNumber(activeResource.phone)}
                className="h-[42px] rounded-xl bg-[#F1F8F4] text-[#0F6E42] text-[11.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy phone</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveResource(null);
                  navigate('support');
                }}
                className="h-[42px] rounded-xl bg-[#0F6E42] text-white text-[11.5px] font-semibold cursor-pointer"
              >
                Call helpline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
