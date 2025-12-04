import { getUser, saveUser } from './storage';

const TRIAL_DURATION_MS = 5 * 60 * 60 * 1000; // 5 horas em milissegundos

export interface SubscriptionStatus {
  hasActiveSubscription: boolean;
  isTrialActive: boolean;
  trialTimeRemaining: number; // em milissegundos
  trialStartedAt?: string;
  subscriptionId?: string;
}

/**
 * Verifica o status da assinatura do usuário
 */
export function getSubscriptionStatus(userId: string): SubscriptionStatus {
  const user = getUser();
  
  if (!user || user.id !== userId) {
    return {
      hasActiveSubscription: false,
      isTrialActive: false,
      trialTimeRemaining: 0,
    };
  }

  // Verifica se tem assinatura ativa
  if (user.subscriptionId && user.subscriptionStatus === 'active') {
    return {
      hasActiveSubscription: true,
      isTrialActive: false,
      trialTimeRemaining: 0,
      subscriptionId: user.subscriptionId,
    };
  }

  // Verifica período de teste
  const trialStartedAt = user.trialStartedAt || user.createdAt;
  const trialStartTime = new Date(trialStartedAt).getTime();
  const currentTime = Date.now();
  const elapsedTime = currentTime - trialStartTime;
  const remainingTime = TRIAL_DURATION_MS - elapsedTime;

  const isTrialActive = remainingTime > 0;

  return {
    hasActiveSubscription: false,
    isTrialActive,
    trialTimeRemaining: Math.max(0, remainingTime),
    trialStartedAt,
  };
}

/**
 * Verifica se o usuário tem acesso ao app
 */
export function hasAccess(userId: string): boolean {
  const status = getSubscriptionStatus(userId);
  return status.hasActiveSubscription || status.isTrialActive;
}

/**
 * Formata o tempo restante do trial
 */
export function formatTrialTime(milliseconds: number): string {
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}min`;
  }
  return `${minutes} minutos`;
}

/**
 * Ativa a assinatura do usuário
 */
export function activateSubscription(userId: string, subscriptionId: string): void {
  const user = getUser();
  
  if (user && user.id === userId) {
    user.subscriptionId = subscriptionId;
    user.subscriptionStatus = 'active';
    user.isPremium = true;
    saveUser(user);
  }
}

/**
 * Inicia o período de teste
 */
export function startTrial(userId: string): void {
  const user = getUser();
  
  if (user && user.id === userId && !user.trialStartedAt) {
    user.trialStartedAt = new Date().toISOString();
    saveUser(user);
  }
}
