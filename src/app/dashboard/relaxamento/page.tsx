"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Play, Pause, RotateCcw, Brain, Heart, Wind } from 'lucide-react';

export default function RelaxamentoPage() {
  const router = useRouter();
  const [activeExercise, setActiveExercise] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const exercises = [
    {
      id: 'breathing',
      title: 'Respiração 4-7-8',
      description: 'Técnica de respiração para reduzir ansiedade',
      duration: '5 minutos',
      icon: Wind,
      steps: [
        'Inspire pelo nariz contando até 4',
        'Segure a respiração contando até 7',
        'Expire pela boca contando até 8',
        'Repita o ciclo 4 vezes'
      ]
    },
    {
      id: 'meditation',
      title: 'Meditação Guiada',
      description: 'Acalme sua mente e reduza o estresse',
      duration: '10 minutos',
      icon: Brain,
      steps: [
        'Sente-se confortavelmente',
        'Feche os olhos suavemente',
        'Concentre-se na sua respiração',
        'Observe seus pensamentos sem julgamento',
        'Retorne ao foco na respiração'
      ]
    },
    {
      id: 'mindfulness',
      title: 'Mindfulness para Comer',
      description: 'Pratique alimentação consciente',
      duration: '15 minutos',
      icon: Heart,
      steps: [
        'Observe a comida antes de comer',
        'Sinta o aroma e a textura',
        'Mastigue devagar, saboreando',
        'Perceba as sensações no corpo',
        'Agradeça pela refeição'
      ]
    }
  ];

  const startExercise = (exerciseId: string) => {
    setActiveExercise(exerciseId);
    setTimer(0);
    setIsRunning(true);
  };

  const pauseExercise = () => {
    setIsRunning(false);
  };

  const resetExercise = () => {
    setTimer(0);
    setIsRunning(false);
    setActiveExercise(null);
  };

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
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Relaxamento e Foco</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cuide da sua mente</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Introdução */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">Por que Relaxar é Importante?</CardTitle>
            <CardDescription className="text-base">
              O estresse e a ansiedade podem sabotar seus objetivos de saúde. 
              Pratique estes exercícios diariamente para manter o equilíbrio.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Exercícios */}
        <div className="space-y-6">
          {exercises.map((exercise) => {
            const Icon = exercise.icon;
            const isActive = activeExercise === exercise.id;

            return (
              <Card key={exercise.id} className={`border-2 hover:shadow-lg transition-shadow ${isActive ? 'border-emerald-500' : ''}`}>
                <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-500 p-3 rounded-xl">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle>{exercise.title}</CardTitle>
                        <CardDescription>{exercise.description}</CardDescription>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {exercise.duration}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    {/* Passos */}
                    <div>
                      <p className="font-semibold mb-2">Como fazer:</p>
                      <ol className="space-y-2">
                        {exercise.steps.map((step, idx) => (
                          <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <span className="font-bold text-emerald-600">{idx + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Controles */}
                    {isActive ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-center gap-4">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={pauseExercise}
                          >
                            <Pause className="w-5 h-5" />
                          </Button>
                          <div className="text-3xl font-bold text-emerald-600">
                            {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={resetExercise}
                          >
                            <RotateCcw className="w-5 h-5" />
                          </Button>
                        </div>
                        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                          Continue respirando profundamente...
                        </p>
                      </div>
                    ) : (
                      <Button
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-600"
                        onClick={() => startExercise(exercise.id)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Começar Exercício
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Dicas Extras */}
        <Card className="mt-8 border-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
          <CardHeader>
            <CardTitle>💡 Dicas para Praticar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>✅ Pratique em um ambiente tranquilo</p>
              <p>✅ Use fones de ouvido com música relaxante (opcional)</p>
              <p>✅ Faça pela manhã ou antes de dormir</p>
              <p>✅ Comece com 5 minutos e aumente gradualmente</p>
              <p>✅ Seja consistente - pratique todos os dias</p>
            </div>
          </CardContent>
        </Card>

        {/* Benefícios */}
        <Card className="mt-6 border-2">
          <CardHeader>
            <CardTitle>Benefícios do Relaxamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🧠</span>
                <div>
                  <p className="font-semibold">Reduz Ansiedade</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Diminui pensamentos negativos
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">💤</span>
                <div>
                  <p className="font-semibold">Melhora o Sono</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Facilita adormecer e dormir melhor
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-semibold">Aumenta o Foco</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Melhora concentração e clareza mental
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🍽️</span>
                <div>
                  <p className="font-semibold">Controla Compulsão</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Reduz vontade de comer por ansiedade
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
