"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  Calendar,
  Coins,
  Crown,
  ShoppingBag,
  ChefHat,
  Scale,
  Brain,
  ShoppingCart,
  HelpCircle,
  Users,
  Wind
} from 'lucide-react';
import { getUser, logout, getTodayChecklist, getMuralPosts, getMissions, getNotifications } from '@/lib/storage';
import { getSubscriptionStatus, hasAccess, startTrial, activateSubscription } from '@/lib/subscription';
import type { User } from '@/lib/types';
import SubscriptionBlocker from '@/components/custom/SubscriptionBlocker';
import TrialBanner from '@/components/custom/TrialBanner';

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState<User | null>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [accessBlocked, setAccessBlocked] = useState(false);
  const [trialExpired, setTrialExpired] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<ReturnType<typeof getSubscriptionStatus> | null>(null);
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
    
    // Verificar se voltou do checkout do Stripe
    const sessionId = searchParams.get('session_id');
    if (sessionId) {
      // Ativar assinatura (em produção, verificar com o backend)
      activateSubscription(currentUser.id, sessionId);
      // Recarregar página sem o parâmetro
      router.replace('/dashboard');
      return;
    }
    
    // Iniciar trial se ainda não iniciou
    startTrial(currentUser.id);
    
    // Verificar status da assinatura
    const status = getSubscriptionStatus(currentUser.id);
    setSubscriptionStatus(status);
    
    // Verificar acesso
    const access = hasAccess(currentUser.id);
    if (!access) {
      setAccessBlocked(true);
      setTrialExpired(!status.isTrialActive);
      setShowSubscriptionModal(true);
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
  }, [router, searchParams]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleNavigate = (path: string) => {
    if (accessBlocked) {
      setShowSubscriptionModal(true);
      return;
    }
    router.push(path);
  };

  const handleTrialExpire = () => {
    setAccessBlocked(true);
    setTrialExpired(true);
    setShowSubscriptionModal(true);
  };

  if (!user) return null;

  const xpForNextLevel = user.level * 100;
  const xpProgress = (user.xp / xpForNextLevel) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Trial Banner */}
      {subscriptionStatus && !subscriptionStatus.hasActiveSubscription && subscriptionStatus.isTrialActive && (
        <TrialBanner 
          timeRemaining={subscriptionStatus.trialTimeRemaining}
          onExpire={handleTrialExpire}
        />
      )}

      {/* Subscription Blocker Modal */}
      <SubscriptionBlocker 
        isOpen={showSubscriptionModal}
        trialExpired={trialExpired}
      />

      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b shadow-sm">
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
            <div className="flex items-center gap-3">
              {user.isPremium && (
                <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleNavigate('/notifications')}
                className="relative"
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

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('/profile')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                Nível
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.level}</div>
              <Progress value={xpProgress} className="mt-2 h-2" />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {user.xp} / {xpForNextLevel} XP
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('/profile')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                Sequência
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.streak} dias</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Continue assim!
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('/profile')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-500" />
                Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.badges.length}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Conquistas desbloqueadas
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('/shop')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Coins className="w-4 h-4 text-amber-500" />
                Moedas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.coins}</div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Disponíveis para gastar
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Checklist Diário */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
            onClick={() => handleNavigate('/checklist')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-xl">
                  <CheckSquare className="w-6 h-6 text-emerald-600" />
                </div>
                {stats.todayCompleted && (
                  <Badge className="bg-emerald-500">Completo!</Badge>
                )}
              </div>
              <CardTitle className="mt-4">Checklist Diário</CardTitle>
              <CardDescription>
                Registre suas refeições e acompanhe seu dia
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Mural Pessoal */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
            onClick={() => handleNavigate('/mural')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-xl">
                  <MessageSquare className="w-6 h-6 text-rose-600" />
                </div>
                {stats.muralPosts > 0 && (
                  <Badge variant="secondary">{stats.muralPosts} posts</Badge>
                )}
              </div>
              <CardTitle className="mt-4">Mural Pessoal</CardTitle>
              <CardDescription>
                Compartilhe sentimentos e progresso
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Missões */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
            onClick={() => handleNavigate('/missions')}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-xl">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                {stats.activeMissions > 0 && (
                  <Badge variant="secondary">{stats.activeMissions} ativas</Badge>
                )}
              </div>
              <CardTitle className="mt-4">Missões</CardTitle>
              <CardDescription>
                Complete desafios e ganhe XP
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Perfil */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
            onClick={() => handleNavigate('/profile')}
          >
            <CardHeader>
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="mt-4">Perfil & Progresso</CardTitle>
              <CardDescription>
                Veja suas conquistas e estatísticas
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Certificados */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
            onClick={() => handleNavigate('/certificates')}
          >
            <CardHeader>
              <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-xl">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="mt-4">Certificados</CardTitle>
              <CardDescription>
                Conquiste medalhas e relatórios
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Loja */}
          <Card 
            className="border-2 hover:shadow-xl transition-all cursor-pointer hover:scale-105 relative overflow-hidden"
            onClick={() => handleNavigate('/shop')}
          >
            <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              NOVO
            </div>
            <CardHeader>
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-3 rounded-xl">
                <ShoppingBag className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="mt-4">Loja</CardTitle>
              <CardDescription>
                Compre moedas, temas e avatares
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Premium Features Section */}
        {!user.isPremium && (
          <Card className="mt-8 border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-amber-500" />
                <div>
                  <CardTitle>Desbloqueie o Premium</CardTitle>
                  <CardDescription>
                    Acesso ilimitado a todas as funcionalidades
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <ChefHat className="w-8 h-8 mx-auto mb-2 text-emerald-600" />
                  <p className="text-sm font-medium">Receitas Exclusivas</p>
                </div>
                <div className="text-center">
                  <Scale className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm font-medium">Análise Avançada</p>
                </div>
                <div className="text-center">
                  <Brain className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-sm font-medium">IA Nutricional</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-rose-600" />
                  <p className="text-sm font-medium">Comunidade VIP</p>
                </div>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold"
                onClick={() => setShowSubscriptionModal(true)}
              >
                <Crown className="w-4 h-4 mr-2" />
                Assinar Agora - R$ 29,90/mês
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
