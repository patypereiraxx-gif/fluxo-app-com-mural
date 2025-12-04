"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Brain, Heart, Coffee, Moon, Smile } from 'lucide-react';

export default function GuiaAnsiedadePage() {
  const router = useRouter();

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
                <h1 className="text-xl font-bold">Guia Anti-Ansiedade</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Vença a compulsão alimentar</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Introdução */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">Entenda a Ansiedade e a Compulsão</CardTitle>
            <CardDescription className="text-base">
              A ansiedade pode desencadear compulsão alimentar. Aprenda a identificar e controlar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300">
              Quando estamos ansiosos, nosso corpo busca conforto imediato, e muitas vezes isso vem através da comida. 
              Mas existem estratégias eficazes para quebrar esse ciclo!
            </p>
          </CardContent>
        </Card>

        {/* Estratégias */}
        <div className="space-y-6">
          {/* 1. Identifique os Gatilhos */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-600" />
                1. Identifique os Gatilhos
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>O que fazer:</strong> Mantenha um diário emocional. Anote quando sentir vontade de comer compulsivamente.
                </p>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Perguntas para se fazer:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• O que eu estava fazendo antes da vontade aparecer?</li>
                    <li>• Como eu estava me sentindo?</li>
                    <li>• Estou realmente com fome ou é ansiedade?</li>
                    <li>• O que posso fazer em vez de comer?</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. Técnicas de Respiração */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20">
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-6 h-6 text-blue-600" />
                2. Técnicas de Respiração
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Respiração 4-7-8:</strong> Acalma o sistema nervoso em minutos.
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Como fazer:</p>
                  <ol className="space-y-2 text-sm">
                    <li>1. Inspire pelo nariz contando até 4</li>
                    <li>2. Segure a respiração contando até 7</li>
                    <li>3. Expire pela boca contando até 8</li>
                    <li>4. Repita 4 vezes</li>
                  </ol>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  💡 Faça isso sempre que sentir ansiedade ou vontade de comer por impulso.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 3. Substitua o Hábito */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20">
              <CardTitle className="flex items-center gap-2">
                <Coffee className="w-6 h-6 text-green-600" />
                3. Substitua o Hábito
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Quando sentir vontade de comer por ansiedade:</strong>
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Alternativas saudáveis:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Beba um copo de água ou chá</li>
                    <li>• Faça 10 minutos de caminhada</li>
                    <li>• Ligue para um amigo</li>
                    <li>• Escreva no seu mural pessoal</li>
                    <li>• Faça alongamentos</li>
                    <li>• Escute uma música relaxante</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 4. Durma Bem */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20">
              <CardTitle className="flex items-center gap-2">
                <Moon className="w-6 h-6 text-indigo-600" />
                4. Durma Bem
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>A falta de sono aumenta a ansiedade e a compulsão alimentar.</strong>
                </p>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Dicas para melhorar o sono:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Durma 7-8 horas por noite</li>
                    <li>• Evite telas 1 hora antes de dormir</li>
                    <li>• Mantenha o quarto escuro e fresco</li>
                    <li>• Crie uma rotina de sono</li>
                    <li>• Evite cafeína após 16h</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 5. Pratique Autocompaixão */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20">
              <CardTitle className="flex items-center gap-2">
                <Smile className="w-6 h-6 text-pink-600" />
                5. Pratique Autocompaixão
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Não se culpe por deslizes.</strong> Eles fazem parte do processo.
                </p>
                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                  <p className="font-semibold mb-2">Lembre-se:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Você está aprendendo novos hábitos</li>
                    <li>• Um deslize não anula todo seu progresso</li>
                    <li>• Seja gentil consigo mesmo</li>
                    <li>• Celebre pequenas vitórias</li>
                    <li>• Foque no progresso, não na perfeição</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resumo Final */}
        <Card className="mt-8 border-4 border-emerald-500 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">Resumo: Sua Estratégia Anti-Ansiedade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-semibold">✅ Identifique seus gatilhos emocionais</p>
              <p className="font-semibold">✅ Use técnicas de respiração (4-7-8)</p>
              <p className="font-semibold">✅ Substitua o hábito por alternativas saudáveis</p>
              <p className="font-semibold">✅ Durma 7-8 horas por noite</p>
              <p className="font-semibold">✅ Seja gentil consigo mesmo</p>
            </div>
            <p className="mt-4 text-gray-700 dark:text-gray-300">
              💡 <strong>Dica de ouro:</strong> Quando sentir vontade de comer por ansiedade, 
              espere 10 minutos fazendo uma das alternativas acima. Muitas vezes a vontade passa!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
