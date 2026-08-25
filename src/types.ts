export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  topic?: string;
  isRoleplay?: boolean;
  isRiskAnalysis?: boolean;
  financialBreakdown?: {
    costPerUnit?: number;
    unitsSold?: number;
    totalSales: number;
    totalExpenses: number;
    netProfit: number;
  };
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  topic?: string;
  messages: ChatMessage[];
  category?: 'general' | 'sales' | 'finance' | 'risk_analysis' | 'quiz' | 'roleplay';
}

export interface RiskAnalysisData {
  enterpriseName: string;
  sector: string;
  productOrService: string;
  targetAudience: string;
  investment: string;
  price: string;
  competition: string;
}

export type TopicCategory =
  | 'business'
  | 'sales_basics'
  | 'social_media'
  | 'finance'
  | 'quiz'
  | 'roleplay'
  | 'consulting'
  | 'risk_analysis';

export interface TopicOption {
  id: TopicCategory;
  emoji: string;
  title: string;
  tagline: string;
  description: string;
  starterPrompt: string;
  accentColor: string;
  badgeText: string;
  suggestedQuestions: string[];
}

export interface RoleplayScenario {
  id: string;
  title: string;
  icon: string;
  description: string;
  customerPersona: string;
  productContext: string;
  initialCustomerPhrase: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Desafío';
  targetSkill: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  category: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mentorTip: string;
}

export interface QuickSalesTip {
  id: string;
  title: string;
  situation: string;
  phraseToSay: string;
  phraseToAvoid: string;
  whyItWorks: string;
  category: 'objeciones' | 'cierre' | 'primer_contacto' | 'redes_sociales';
}
