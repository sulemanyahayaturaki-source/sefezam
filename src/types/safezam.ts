export type ScreenId =
  | 'splash'
  | 'onboarding-1'
  | 'onboarding-2'
  | 'onboarding-3'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'home'
  | 'learn'
  | 'risks'
  | 'prevention'
  | 'support'
  | 'resources'
  | 'nav-map';

export type WorkspaceView = 'prototype' | 'hifi' | 'wireframes' | 'mockups' | 'flow';

export type FidelityMode = 'hifi' | 'wireframe';

export type ScreenGroup = 'Entry' | 'Authentication' | 'Core App' | 'Care & Info';

export interface ScreenMeta {
  id: ScreenId;
  code: string;
  number: string;
  title: string;
  shortTitle: string;
  group: ScreenGroup;
  statusBarTheme: 'light' | 'dark';
  hasBottomNav: boolean;
  summary: string;
  userGoal: string;
  zamfaraContext: string;
  sdgNote: string;
  keyComponents: string[];
  incoming: ScreenId[];
  outgoing: ScreenId[];
}

export interface SafeZamUser {
  name: string;
  role: 'Youth / Student' | 'Parent / Guardian' | 'Educator / Leader';
  lga: string;
  email: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: 'Youth' | 'Parents' | 'Students' | 'Health';
  readTime: string;
  summary: string;
  image?: string;
  paragraphs: string[];
  takeaways: string[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface SubstanceRisk {
  id: string;
  name: string;
  localNote: string;
  riskLevel: 'High Risk' | 'Severe Risk' | 'Moderate–High Risk';
  summary: string;
  impacts: {
    physical: string[];
    mental: string[];
    academic: string[];
    social: string[];
  };
  warningSigns: string[];
  myth: string;
  fact: string;
}

export interface PreventionHabit {
  id: string;
  title: string;
  detail: string;
  category: 'Routine' | 'Mindset' | 'Community' | 'Family';
}

export interface RefusalScript {
  id: string;
  situation: string;
  setting: string;
  prompt: string;
  calmResponse: string;
  exitMove: string;
}

export interface ZamfaraResource {
  id: string;
  name: string;
  type: 'Hospital' | 'Counselling' | 'Rehabilitation' | 'Youth Centre' | 'Agency';
  lga: string;
  address: string;
  landmark: string;
  hours: string;
  phone: string;
  services: string[];
  costNote: string;
}

export interface HelplineItem {
  id: string;
  name: string;
  number: string;
  availability: string;
  scope: string;
  note: string;
  urgent?: boolean;
}

export interface FlowNodeLayout {
  id: ScreenId;
  x: number;
  y: number;
  lane: string;
}

export interface FlowEdge {
  from: ScreenId;
  to: ScreenId;
  label: string;
  kind: 'primary' | 'auth' | 'tab' | 'support';
}
