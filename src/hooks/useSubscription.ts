"use client";

import { useState, useEffect } from 'react';
import { getUser } from '@/lib/storage';
import { getSubscriptionStatus, startTrial } from '@/lib/subscription';

export function useSubscription() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState({
    hasActiveSubscription: false,
    isTrialActive: false,
    trialTimeRemaining: 0,
  });

  useEffect(() => {
    const checkAccess = () => {
      const user = getUser();
      
      if (!user) {
        setHasAccess(false);
        setIsLoading(false);
        return;
      }

      // Iniciar trial se for a primeira vez
      if (!user.trialStartedAt && !user.subscriptionId) {
        startTrial(user.id);
      }

      const status = getSubscriptionStatus(user.id);
      setSubscriptionStatus(status);
      setHasAccess(status.hasActiveSubscription || status.isTrialActive);
      setIsLoading(false);
    };

    checkAccess();

    // Atualizar a cada 30 segundos
    const interval = setInterval(checkAccess, 30000);

    return () => clearInterval(interval);
  }, []);

  return {
    isLoading,
    hasAccess,
    subscriptionStatus,
  };
}
