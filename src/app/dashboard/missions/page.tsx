"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Target, Trophy, Zap, CheckCircle2, Lock } from 'lucide-react';
import { getUser, getMissions } from '@/lib/storage';
import type { Mission } from '@/lib/types';

export default function MissionsPage() {
  const router = useRouter();
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/');
      return;
    }

    const userMissions = getMissions();
    setMissions(userMissions);
  }, [router]);

  const activeMissions = missions.filter(m => !m.completed);
  const completedMissions = missions.filter(m => m.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Missões</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Complete missões e ganhe XP
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Card */}
        <Card className="mb-6 border-2 shadow-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
          <CardHeader>
            <CardTitle>Suas Missões</CardTitle>
            <CardDescription className="text-amber-100">
              {completedMissions.length} de {missions.length} completadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold">{activeMissions.length}</p>
                <p className="text-xs text-amber-100">Ativas</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{completedMissions.length}</p>
                <p className="text-xs text-amber-100">Completas</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">
                  {completedMissions.reduce((acc, m) => acc + m.xpReward, 0)}
                </p>
                <p className="text-xs text-amber-100">XP Ganho</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Missions */}
        {activeMissions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-amber-600" />
              Missões Ativas
            </h2>
            <div className="space-y-4">
              {activeMissions.map((mission) => {
                const progress = (mission.progress / mission.target) * 100;
                return (
                  <Card key={mission.id} className="border-2 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-1">{mission.title}</CardTitle>
                          <CardDescription>{mission.description}</CardDescription>
                        </div>
                        <Badge className="bg-amber-500 hover:bg-amber-600">
                          <Zap className="w-3 h-3 mr-1" />
                          +{mission.xpReward} XP
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Progresso</span>
                          <span className="font-medium">
                            {mission.progress} / {mission.target}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Completed Missions */}
        {completedMissions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-emerald-600" />
              Missões Completadas
            </h2>
            <div className="space-y-4">
              {completedMissions.map((mission) => (
                <Card key={mission.id} className="border-2 bg-gray-50 dark:bg-gray-800/50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-1 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          {mission.title}
                        </CardTitle>
                        <CardDescription>{mission.description}</CardDescription>
                      </div>
                      <Badge variant="secondary">
                        <Zap className="w-3 h-3 mr-1" />
                        +{mission.xpReward} XP
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Coming Soon */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Lock className="w-6 h-6 text-gray-400" />
            Em Breve
          </h2>
          <Card className="border-2 border-dashed">
            <CardContent className="p-8 text-center">
              <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Novas missões em breve!
              </p>
              <p className="text-sm text-gray-500">
                Continue completando suas missões atuais para desbloquear novos desafios
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
