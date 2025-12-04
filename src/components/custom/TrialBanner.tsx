"use client";

import { useEffect, useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { formatTrialTime } from '@/lib/subscription';

interface TrialBannerProps {
  timeRemaining: number;
  onExpire: () => void;
}

export default function TrialBanner({ timeRemaining: initialTime, onExpire }: TrialBannerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);

  useEffect(() => {
    setTimeRemaining(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (timeRemaining <= 0) {
      onExpire();
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1000;
        if (newTime <= 0) {
          clearInterval(interval);
          onExpire();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining, onExpire]);

  if (timeRemaining <= 0) return null;

  return (
    <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-3 shadow-lg">
      <div className="container mx-auto flex items-center justify-center gap-3 text-sm md:text-base">
        <Clock className="w-5 h-5 animate-pulse" />
        <p className="font-medium">
          Período de teste: <span className="font-bold">{formatTrialTime(timeRemaining)}</span> restantes
        </p>
        <Sparkles className="w-5 h-5" />
      </div>
    </div>
  );
}
