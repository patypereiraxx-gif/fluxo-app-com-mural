"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, MessageCircle, Users, Mail, Send } from 'lucide-react';

export default function ComunidadePage() {
  const router = useRouter();

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Quero participar da comunidade NutriQuest', '_blank');
  };

  const handleTelegram = () => {
    window.open('https://t.me/nutriquest', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:comunidade@nutriquest.com?subject=Quero participar da comunidade';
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
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Comunidade Exclusiva</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Conecte-se com outros membros</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Introdução */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
          <CardHeader>
            <CardTitle className="text-2xl">Junte-se à Nossa Comunidade!</CardTitle>
            <CardDescription className="text-emerald-100">
              Compartilhe experiências, tire dúvidas e receba apoio de pessoas que estão na mesma jornada que você
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Benefícios */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle>Por que participar?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-semibold">Suporte Diário</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receba motivação e apoio todos os dias
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🍽️</span>
                <div>
                  <p className="font-semibold">Troca de Receitas</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Compartilhe e descubra novas receitas saudáveis
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-semibold">Desafios em Grupo</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Participe de desafios coletivos e ganhe badges especiais
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📚</span>
                <div>
                  <p className="font-semibold">Conteúdo Exclusivo</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Acesso antecipado a novos recursos e atualizações
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Canais de Comunicação */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Escolha seu canal preferido:</h2>

          {/* WhatsApp */}
          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleWhatsApp}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl">
                    <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <CardTitle>Grupo WhatsApp</CardTitle>
                    <CardDescription>
                      Interação em tempo real com a comunidade
                    </CardDescription>
                  </div>
                </div>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Send className="w-4 h-4 mr-2" />
                  Entrar
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Telegram */}
          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleTelegram}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-xl">
                    <Send className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <CardTitle>Canal Telegram</CardTitle>
                    <CardDescription>
                      Receba dicas diárias e conteúdo exclusivo
                    </CardDescription>
                  </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Send className="w-4 h-4 mr-2" />
                  Entrar
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* E-mail */}
          <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={handleEmail}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <CardTitle>Newsletter por E-mail</CardTitle>
                    <CardDescription>
                      Receba resumos semanais e novidades
                    </CardDescription>
                  </div>
                </div>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Mail className="w-4 h-4 mr-2" />
                  Inscrever
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Regras da Comunidade */}
        <Card className="mt-8 border-2 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
          <CardHeader>
            <CardTitle>Regras da Comunidade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>✅ Seja respeitoso e gentil com todos os membros</p>
              <p>✅ Compartilhe experiências positivas e construtivas</p>
              <p>✅ Evite spam e conteúdo não relacionado</p>
              <p>✅ Respeite a privacidade dos outros membros</p>
              <p>✅ Celebre as conquistas dos outros</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
