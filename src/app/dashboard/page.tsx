"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Apple, 
  CheckSquare, 
  MessageSquare, 
  Trophy, 
  Target, 
  Bell, 
  LogOut,
  Flame,
  Award,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { getUser, logout, getTodayChecklist, getMuralPosts, getMissions, getNotifications } from '@/lib/storage';
import type { User } from '@/lib/types';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    todayCompleted: false,
    muralPosts: 0,
    activeMissions: 0,
    unreadNotifications: 0,
  });

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      router.push('/');
      return;
    }
    
    setUser(currentUser);
    
    // Calcular estatísticas
    const todayChecklist = getTodayChecklist(currentUser.id);
    const muralPosts = getMuralPosts(currentUser.id);
    const missions = getMissions();
    const notifications = getNotifications(currentUser.id);
    
    setStats({
      todayCompleted: todayChecklist?.completed || false,
      muralPosts: muralPosts.length,
      activeMissions: missions.filter(m => !m.completed).length,
      unreadNotifications: notifications.filter(n => !n.read).length,
    });
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!user) return null;

  const xpForNextLevel = user.level * 100;
  const xpProgress = (user.xp / xpForNextLevel) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-2 rounded-xl">
                <Apple className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">NutriQuest</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Olá, {user.name}!</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => router.push('/dashboard/notifications')}
              >
                <Bell className="w-5 h-5" />
                {stats.unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {stats.unreadNotifications}
                  </span>
                )}
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* User Stats Card */}
        <Card className="mb-8 border-2 shadow-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Nível {user.level}</CardTitle>
                <CardDescription className="text-emerald-100">
                  {user.xp} / {xpForNextLevel} XP
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-orange-300" />
                <span className="text-2xl font-bold">{user.streak}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={xpProgress} className="h-3 bg-emerald-300" />
            <div className="mt-4 flex gap-2 flex-wrap">
              {user.badges.slice(0, 5).map((badge) => (
                <Badge key={badge.id} variant="secondary" className="text-lg">
                  {badge.icon}
                </Badge>
              ))}
              {user.badges.length > 5 && (
                <Badge variant="secondary">+{user.badges.length - 5}</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2"
            onClick={() => router.push('/dashboard/checklist')}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stats.todayCompleted ? 'bg-green-100 dark:bg-green-900' : 'bg-blue-100 dark:bg-blue-900'}`}>
                  <CheckSquare className={`w-6 h-6 ${stats.todayCompleted ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`} />
                </div>
                <div>
                  <CardTitle className="text-lg">Checklist</CardTitle>
                  <CardDescription className="text-xs">
                    {stats.todayCompleted ? 'Completo hoje!' : 'Registre suas refeições'}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2"
            onClick={() => router.push('/dashboard/mural')}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900">
                  <MessageSquare className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <div>
                  <CardTitle className="text-lg">Mural</CardTitle>
                  <CardDescription className="text-xs">
                    {stats.muralPosts} posts
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2"
            onClick={() => router.push('/dashboard/missions')}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900">
                  <Target className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <CardTitle className="text-lg">Missões</CardTitle>
                  <CardDescription className="text-xs">
                    {stats.activeMissions} ativas
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-lg transition-shadow border-2"
            onClick={() => router.push('/dashboard/achievements')}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900">
                  <Trophy className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-lg">Conquistas</CardTitle>
                  <CardDescription className="text-xs">
                    {user.badges.length} badges
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Today's Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Resumo de Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Checklist diário</span>
                  <Badge variant={stats.todayCompleted ? "default" : "secondary"}>
                    {stats.todayCompleted ? 'Completo' : 'Pendente'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Sequência atual</span>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="font-bold">{user.streak} dias</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">XP ganho hoje</span>
                  <span className="font-bold text-emerald-600">+{user.xp} XP</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Progresso Geral
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Nível</span>
                    <span className="font-bold">Nível {user.level}</span>
                  </div>
                  <Progress value={xpProgress} className="h-2" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total de badges</span>
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span className="font-bold">{user.badges.length}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Posts no mural</span>
                  <span className="font-bold">{stats.muralPosts}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
