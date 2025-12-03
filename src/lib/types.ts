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
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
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
