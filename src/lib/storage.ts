// Sistema de armazenamento local para o app
import { User, DailyChecklist, MuralPost, Mission, Notification, Certificate, Purchase, ShopItem } from './types';

const STORAGE_KEYS = {
  USER: 'nutri_user',
  CHECKLISTS: 'nutri_checklists',
  MURAL: 'nutri_mural',
  MISSIONS: 'nutri_missions',
  NOTIFICATIONS: 'nutri_notifications',
  CERTIFICATES: 'nutri_certificates',
  PURCHASES: 'nutri_purchases',
};

// Constantes do período de teste
const TRIAL_DURATION_HOURS = 5;
const TRIAL_DURATION_MINUTES = TRIAL_DURATION_HOURS * 60;

// User Management
export const saveUser = (user: User) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }
};

export const getUser = (): User | null => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
};

// Trial Management
export const startTrial = () => {
  const user = getUser();
  if (user && !user.trialStartedAt) {
    user.trialStartedAt = new Date().toISOString();
    user.trialUsedMinutes = 0;
    saveUser(user);
  }
};

export const updateTrialUsage = () => {
  const user = getUser();
  if (user && user.trialStartedAt && !user.isPremium) {
    const startTime = new Date(user.trialStartedAt).getTime();
    const currentTime = new Date().getTime();
    const minutesUsed = Math.floor((currentTime - startTime) / (1000 * 60));
    user.trialUsedMinutes = minutesUsed;
    saveUser(user);
  }
};

export const getTrialStatus = (): {
  isActive: boolean;
  minutesRemaining: number;
  hoursRemaining: number;
  expired: boolean;
} => {
  const user = getUser();
  
  if (!user) {
    return { isActive: false, minutesRemaining: 0, hoursRemaining: 0, expired: true };
  }

  // Se é premium, não precisa de trial
  if (user.isPremium) {
    return { isActive: false, minutesRemaining: 0, hoursRemaining: 0, expired: false };
  }

  // Se nunca iniciou o trial
  if (!user.trialStartedAt) {
    return { isActive: true, minutesRemaining: TRIAL_DURATION_MINUTES, hoursRemaining: TRIAL_DURATION_HOURS, expired: false };
  }

  // Calcular tempo usado
  const startTime = new Date(user.trialStartedAt).getTime();
  const currentTime = new Date().getTime();
  const minutesUsed = Math.floor((currentTime - startTime) / (1000 * 60));
  const minutesRemaining = Math.max(0, TRIAL_DURATION_MINUTES - minutesUsed);
  const hoursRemaining = Math.floor(minutesRemaining / 60);
  const expired = minutesRemaining <= 0;

  return {
    isActive: !expired,
    minutesRemaining,
    hoursRemaining,
    expired,
  };
};

export const hasAccess = (): boolean => {
  const user = getUser();
  if (!user) return false;

  // Se é premium, tem acesso
  if (checkPremiumStatus()) return true;

  // Verificar trial
  const trialStatus = getTrialStatus();
  return trialStatus.isActive && !trialStatus.expired;
};

// Coins Management
export const addCoins = (amount: number) => {
  const user = getUser();
  if (user) {
    user.coins = (user.coins || 0) + amount;
    saveUser(user);
  }
};

export const removeCoins = (amount: number): boolean => {
  const user = getUser();
  if (user && user.coins >= amount) {
    user.coins -= amount;
    saveUser(user);
    return true;
  }
  return false;
};

// Premium Management
export const activatePremium = (months: number = 1) => {
  const user = getUser();
  if (user) {
    const now = new Date();
    const expirationDate = new Date(now.setMonth(now.getMonth() + months));
    user.isPremium = true;
    user.premiumUntil = expirationDate.toISOString();
    saveUser(user);
  }
};

export const checkPremiumStatus = (): boolean => {
  const user = getUser();
  if (user && user.isPremium && user.premiumUntil) {
    const now = new Date();
    const expiration = new Date(user.premiumUntil);
    if (now > expiration) {
      user.isPremium = false;
      saveUser(user);
      return false;
    }
    return true;
  }
  return false;
};

// Purchase Management
export const savePurchase = (purchase: Purchase) => {
  if (typeof window !== 'undefined') {
    const purchases = getPurchases();
    purchases.push(purchase);
    localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases));
    
    // Adicionar item à lista de comprados do usuário
    const user = getUser();
    if (user) {
      if (!user.purchasedItems) user.purchasedItems = [];
      user.purchasedItems.push(purchase.itemId);
      saveUser(user);
    }
  }
};

export const getPurchases = (userId?: string): Purchase[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.PURCHASES);
    const purchases = data ? JSON.parse(data) : [];
    return userId ? purchases.filter((p: Purchase) => p.userId === userId) : purchases;
  }
  return [];
};

export const hasItem = (itemId: string): boolean => {
  const user = getUser();
  return user?.purchasedItems?.includes(itemId) || false;
};

// Checklist Management
export const saveChecklist = (checklist: DailyChecklist) => {
  if (typeof window !== 'undefined') {
    const checklists = getChecklists();
    const index = checklists.findIndex(c => c.id === checklist.id);
    if (index >= 0) {
      checklists[index] = checklist;
    } else {
      checklists.push(checklist);
    }
    localStorage.setItem(STORAGE_KEYS.CHECKLISTS, JSON.stringify(checklists));
  }
};

export const getChecklists = (): DailyChecklist[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.CHECKLISTS);
    return data ? JSON.parse(data) : [];
  }
  return [];
};

export const getTodayChecklist = (userId: string): DailyChecklist | null => {
  const today = new Date().toISOString().split('T')[0];
  const checklists = getChecklists();
  return checklists.find(c => c.userId === userId && c.date === today) || null;
};

// Mural Management
export const saveMuralPost = (post: MuralPost) => {
  if (typeof window !== 'undefined') {
    const posts = getMuralPosts();
    posts.unshift(post);
    localStorage.setItem(STORAGE_KEYS.MURAL, JSON.stringify(posts));
  }
};

export const getMuralPosts = (userId?: string): MuralPost[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.MURAL);
    const posts = data ? JSON.parse(data) : [];
    return userId ? posts.filter((p: MuralPost) => p.userId === userId) : posts;
  }
  return [];
};

// Missions Management
export const getMissions = (): Mission[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.MISSIONS);
    if (data) return JSON.parse(data);
    
    // Missões iniciais
    const defaultMissions: Mission[] = [
      {
        id: '1',
        title: 'Primeira Refeição',
        description: 'Registre sua primeira refeição com foto',
        xpReward: 50,
        completed: false,
        progress: 0,
        target: 1,
      },
      {
        id: '2',
        title: 'Sequência de 3 dias',
        description: 'Complete o checklist por 3 dias seguidos',
        xpReward: 100,
        completed: false,
        progress: 0,
        target: 3,
      },
      {
        id: '3',
        title: 'Compartilhe no Mural',
        description: 'Faça 5 posts no seu mural pessoal',
        xpReward: 75,
        completed: false,
        progress: 0,
        target: 5,
      },
    ];
    
    localStorage.setItem(STORAGE_KEYS.MISSIONS, JSON.stringify(defaultMissions));
    return defaultMissions;
  }
  return [];
};

export const updateMission = (missionId: string, progress: number) => {
  if (typeof window !== 'undefined') {
    const missions = getMissions();
    const mission = missions.find(m => m.id === missionId);
    if (mission) {
      mission.progress = Math.min(progress, mission.target);
      mission.completed = mission.progress >= mission.target;
      localStorage.setItem(STORAGE_KEYS.MISSIONS, JSON.stringify(missions));
      
      if (mission.completed) {
        const user = getUser();
        if (user) {
          user.xp += mission.xpReward;
          checkLevelUp(user);
          saveUser(user);
        }
      }
    }
  }
};

// XP and Level System
export const addXP = (amount: number) => {
  const user = getUser();
  if (user) {
    user.xp += amount;
    checkLevelUp(user);
    saveUser(user);
  }
};

const checkLevelUp = (user: User) => {
  const xpForNextLevel = user.level * 100;
  if (user.xp >= xpForNextLevel) {
    user.level += 1;
    user.xp -= xpForNextLevel;
    
    // Adicionar badge de nível
    user.badges.push({
      id: `level-${user.level}`,
      name: `Nível ${user.level}`,
      description: `Alcançou o nível ${user.level}`,
      icon: '🏆',
      unlockedAt: new Date().toISOString(),
    });
  }
};

// Notifications
export const addNotification = (notification: Notification) => {
  if (typeof window !== 'undefined') {
    const notifications = getNotifications();
    notifications.unshift(notification);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }
};

export const getNotifications = (userId?: string): Notification[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    const notifications = data ? JSON.parse(data) : [];
    return userId ? notifications.filter((n: Notification) => n.userId === userId) : notifications;
  }
  return [];
};

export const markNotificationAsRead = (notificationId: string) => {
  if (typeof window !== 'undefined') {
    const notifications = getNotifications();
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    }
  }
};
