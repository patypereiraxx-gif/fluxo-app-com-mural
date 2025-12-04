"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, CheckCircle2, Target } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Qual é o seu principal objetivo com a alimentação saudável?',
    options: [
      'Perder peso',
      'Ganhar energia',
      'Melhorar a saúde',
      'Controlar a ansiedade'
    ]
  },
  {
    id: 2,
    question: 'Com que frequência você come alimentos processados?',
    options: [
      'Todos os dias',
      '3-4 vezes por semana',
      '1-2 vezes por semana',
      'Raramente'
    ]
  },
  {
    id: 3,
    question: 'Você costuma pular refeições?',
    options: [
      'Sim, frequentemente',
      'Às vezes',
      'Raramente',
      'Nunca'
    ]
  },
  {
    id: 4,
    question: 'Quanto tempo você tem para preparar suas refeições?',
    options: [
      'Menos de 15 minutos',
      '15-30 minutos',
      '30-60 minutos',
      'Mais de 1 hora'
    ]
  },
  {
    id: 5,
    question: 'Qual é o seu maior desafio com alimentação saudável?',
    options: [
      'Falta de tempo',
      'Custo alto',
      'Falta de conhecimento',
      'Ansiedade e compulsão'
    ]
  }
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');

  const handleNext = () => {
    if (!selectedAnswer) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer('');

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    // Análise simples baseada nas respostas
    const hasTimeIssue = answers[3] === 'Menos de 15 minutos';
    const hasCostIssue = answers[4] === 'Custo alto';
    const hasAnxietyIssue = answers[4] === 'Ansiedade e compulsão';
    const eatsProcessed = answers[1] === 'Todos os dias' || answers[1] === '3-4 vezes por semana';

    return {
      hasTimeIssue,
      hasCostIssue,
      hasAnxietyIssue,
      eatsProcessed
    };
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const result = getResult();

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                  <h1 className="text-xl font-bold">Resultado do Quiz</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Seu perfil personalizado</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card className="border-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white mb-8">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <CheckCircle2 className="w-8 h-8" />
                Parabéns! Quiz Completo
              </CardTitle>
              <CardDescription className="text-emerald-100">
                Baseado nas suas respostas, criamos um plano personalizado para você
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Seu Perfil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.hasTimeIssue && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="font-semibold mb-2">⏰ Você tem pouco tempo</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Recomendamos nossas <strong>Receitas Rápidas</strong> (menos de 15 minutos) 
                        e o <strong>Cardápio Semanal</strong> para planejar com antecedência.
                      </p>
                    </div>
                  )}

                  {result.hasCostIssue && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="font-semibold mb-2">💰 Você busca economia</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Nossa <strong>Lista de Compras Inteligente</strong> e <strong>Receitas Baratas</strong> 
                        vão te ajudar a economizar sem perder qualidade.
                      </p>
                    </div>
                  )}

                  {result.hasAnxietyIssue && (
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <p className="font-semibold mb-2">🧠 Você lida com ansiedade</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        O <strong>Guia Anti-Ansiedade</strong> e o <strong>Mural Pessoal</strong> 
                        são essenciais para você. Aprenda técnicas para controlar a compulsão.
                      </p>
                    </div>
                  )}

                  {result.eatsProcessed && (
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <p className="font-semibold mb-2">🍔 Você consome muitos processados</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        O <strong>Desafio 21 Dias</strong> vai te ajudar a substituir gradualmente 
                        alimentos processados por comida de verdade.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
              <CardHeader>
                <CardTitle>Seu Plano de Ação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">1️⃣</span>
                    <div>
                      <p className="font-semibold">Comece pelo Cardápio Semanal</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Planeje suas refeições da semana
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">2️⃣</span>
                    <div>
                      <p className="font-semibold">Use a Lista de Compras</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Compre apenas o necessário e economize
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">3️⃣</span>
                    <div>
                      <p className="font-semibold">Inicie o Desafio 21 Dias</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Crie hábitos saudáveis passo a passo
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">4️⃣</span>
                    <div>
                      <p className="font-semibold">Registre no Checklist Diário</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Acompanhe suas refeições e ganhe XP
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button 
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600"
                onClick={() => router.push('/dashboard')}
              >
                Ir para o Dashboard
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setCurrentQuestion(0);
                  setAnswers([]);
                  setShowResult(false);
                  setSelectedAnswer('');
                }}
              >
                Refazer Quiz
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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
                <h1 className="text-xl font-bold">Quiz de Alimentação</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Descubra seu perfil</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="border-2 mb-6">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">{questions[currentQuestion].question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-4 border-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>

            <Button 
              className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-600"
              onClick={handleNext}
              disabled={!selectedAnswer}
            >
              {currentQuestion < questions.length - 1 ? 'Próxima' : 'Ver Resultado'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
