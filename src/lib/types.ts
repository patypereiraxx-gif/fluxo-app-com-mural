// Tipos do sistema de acompanhamento nutricional

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  level: number;
  xp: number;
  badges: Badge[];
  streak: number;
  coins: number; // Moedas virtuais
  isPremium: boolean; // Status de assinatura
  premiumUntil?: string; // Data de expiração da assinatura
  purchasedItems: string[]; // IDs dos itens comprados
  trialStartedAt?: string; // Início do período de teste gratuito
  trialUsedMinutes?: number; // Minutos já utilizados do teste
  subscriptionId?: string; // ID da assinatura no Stripe
  subscriptionStatus?: 'active' | 'canceled' | 'past_due'; // Status da assinatura
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  isPremium?: boolean; // Badge exclusiva para premium
}

export interface DailyChecklist {
  id: string;
  userId: string;
  date: string;
  items: ChecklistItem[];
  completed: boolean;
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  time?: string;
  photo?: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}

export interface MuralPost {
  id: string;
  userId: string;
  type: 'feeling' | 'progress' | 'photo';
  content: string;
  photo?: string;
  createdAt: string;
  likes: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
  progress: number;
  target: number;
  isPremium?: boolean; // Missão exclusiva para premium
}

export interface Notification {
  id: string;
  userId: string;
  type: 'meal' | 'mural' | 'engagement' | 'achievement';
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Certificate {
  id: string;
  userId: string;
  level: 'bronze' | 'prata' | 'ouro' | 'platina';
  issuedAt: string;
  report: {
    totalDays: number;
    completedDays: number;
    totalMeals: number;
    averageCalories: number;
    badges: number;
  };
}

// Novos tipos para sistema de pagamentos

export interface Subscription {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  popular?: boolean;
}

export interface ShopItem {
  id: string;
  type: 'coins' | 'theme' | 'avatar' | 'mission' | 'certificate';
  name: string;
  description: string;
  price: number;
  icon: string;
  value?: number; // Para pacotes de moedas
  isPremiumOnly?: boolean;
}

export interface Purchase {
  id: string;
  userId: string;
  itemId: string;
  itemType: string;
  amount: number;
  purchasedAt: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  isPremium: boolean;
}

export interface Avatar {
  id: string;
  name: string;
  image: string;
  rarity: 'comum' | 'raro' | 'épico' | 'lendário';
  isPremium: boolean;
}
