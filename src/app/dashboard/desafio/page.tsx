"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Target, CheckCircle2, Calendar, Trophy, Flame } from 'lucide-react';
import { getUser, addXP, saveUser } from '@/lib/storage';

interface DayChallenge {
  day: number;
  title: string;
  description: string;
  completed: boolean;
  xpReward: number;
}

export default function DesafioPage() {
  const router = useRouter();
  const [challenges, setChallenges] = useState<DayChallenge[]>([]);
  const [currentDay, setCurrentDay] = useState(1);

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/');
      return;
    }

    // Carregar progresso do desafio
    const savedChallenges = localStorage.getItem('challenge_21days');
    if (savedChallenges) {
      setChallenges(JSON.parse(savedChallenges));
    } else {
      // Inicializar desafio
      const initialChallenges: DayChallenge[] = Array.from({ length: 21 }, (_, i) => ({
        day: i + 1,
        title: `Dia ${i + 1}`,
        description: getDayDescription(i + 1),
        completed: false,
        xpReward: 50
      }));
      setChallenges(initialChallenges);
      localStorage.setItem('challenge_21days', JSON.stringify(initialChallenges));
    }

    const savedDay = localStorage.getItem('challenge_current_day');
    if (savedDay) {
      setCurrentDay(parseInt(savedDay));
    }
  }, [router]);

  const getDayDescription = (day: number): string => {
    const descriptions: { [key: number]: string } = {
      1: 'Registre todas as suas refeições com foto',
      2: 'Beba 2 litros de água',
      3: 'Prepare uma refeição saudável em casa',
      4: 'Evite alimentos processados',
      5: 'Faça 30 minutos de caminhada',
      6: 'Coma pelo menos 3 porções de frutas',
      7: 'Dia de reflexão: escreva no mural como se sente',
      8: 'Substitua refrigerante por água ou suco natural',
      9: 'Prepare seu lanche da tarde em casa',
      10: 'Coma devagar e mastigue bem',
      11: 'Experimente uma receita nova e saudável',
      12: 'Evite comer depois das 20h',
      13: 'Faça alongamentos pela manhã',
      14: 'Dia livre: escolha uma recompensa saudável',
      15: 'Prepare todas as refeições em casa',
      16: 'Aumente a ingestão de vegetais',
      17: 'Pratique mindful eating',
      18: 'Compartilhe uma receita saudável',
      19: 'Faça exercícios por 45 minutos',
      20: 'Reflita sobre sua jornada',
      21: 'Celebre! Você completou o desafio!'
    };
    return descriptions[day] || 'Complete o desafio do dia';
  };

  const handleCompleteDay = (day: number) => {
    const user = getUser();
    if (!user) return;

    const updatedChallenges = challenges.map(c => 
      c.day === day ? { ...c, completed: true } : c
    );
    setChallenges(updatedChallenges);
    localStorage.setItem('challenge_21days', JSON.stringify(updatedChallenges));

    // Adicionar XP
    addXP(50);

    // Avançar para próximo dia
    if (day === currentDay && day < 21) {
      const nextDay = day + 1;
      setCurrentDay(nextDay);
      localStorage.setItem('challenge_current_day', nextDay.toString());
    }

    // Se completou o desafio
    if (day === 21) {
      const user = getUser();
      if (user) {
        user.badges.push({
          id: 'challenge-21days',
          name: 'Desafio 21 Dias',
          description: 'Completou o desafio de 21 dias',
          icon: '🏆',
          unlockedAt: new Date().toISOString(),
          isPremium: false
        });
        saveUser(user);
      }
    }
  };

  const completedDays = challenges.filter(c => c.completed).length;
  const progress = (completedDays / 21) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-2 rounded-xl">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Desafio 21 Dias</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Emagreça com comida de verdade</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progresso Geral */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Seu Progresso</CardTitle>
            <CardDescription className="text-emerald-100">
              {completedDays} de 21 dias completados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="h-4 bg-emerald-300" />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5" />
                <span className="font-semibold">Dia atual: {currentDay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <span className="font-semibold">{completedDays * 50} XP ganhos</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Desafios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {challenges.map((challenge) => (
            <Card 
              key={challenge.day}
              className={`border-2 transition-all ${
                challenge.completed 
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-500' 
                  : challenge.day === currentDay
                  ? 'border-emerald-500 shadow-lg'
                  : 'opacity-60'
              }`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    {challenge.title}
                  </CardTitle>
                  {challenge.completed && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                </div>
                <CardDescription>{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant={challenge.completed ? "default" : "secondary"}>
                    +{challenge.xpReward} XP
                  </Badge>
                  {!challenge.completed && challenge.day === currentDay && (
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-emerald-500 to-teal-600"
                      onClick={() => handleCompleteDay(challenge.day)}
                    >
                      Completar
                    </Button>
                  )}
                  {challenge.completed && (
                    <Badge className="bg-green-600">
                      Concluído
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mensagem de Conclusão */}
        {completedDays === 21 && (
          <Card className="mt-8 border-4 border-amber-500 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Trophy className="w-8 h-8 text-amber-600" />
                Parabéns! Você completou o desafio!
              </CardTitle>
              <CardDescription className="text-lg">
                Você conquistou o badge "Desafio 21 Dias" e ganhou 1050 XP!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300">
                Continue mantendo esses hábitos saudáveis e veja sua transformação continuar! 🎉
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
