"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Check, 
  Crown, 
  Sparkles, 
  Zap,
  ArrowLeft
} from 'lucide-react';
import { getUser, activatePremium } from '@/lib/storage';
import type { User } from '@/lib/types';

export default function PlansPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      router.push('/');
      return;
    }
    setUser(currentUser);
  }, [router]);

  const handleSubscribe = async () => {
    setIsProcessing(true);
    
    // Simular processamento de pagamento
    setTimeout(() => {
      activatePremium(1);
      const updatedUser = getUser();
      setUser(updatedUser);
      setIsProcessing(false);
      
      // Mostrar mensagem de sucesso
      alert('🎉 Assinatura Premium ativada com sucesso!');
    }, 2000);
  };

  if (!user) return null;

  const benefits = [
    'Mini-jogos ilimitados',
    'Mural ilimitado',
    'Avatares + temas premium',
    'Notificações personalizadas',
    'Certificados digitais',
    'Medalhas digitais exclusivas',
    'Sem anúncios',
    'Suporte prioritário'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/dashboard')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Planos e Assinatura</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Desbloqueie todo o potencial do NutriQuest
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Status Atual */}
        {user.isPremium && (
          <Card className="mb-8 border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-amber-600" />
                <CardTitle>Você é Premium!</CardTitle>
              </div>
              <CardDescription>
                Sua assinatura está ativa até {user.premiumUntil ? new Date(user.premiumUntil).toLocaleDateString('pt-BR') : 'N/A'}
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* Plano Premium */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Assinatura Premium
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Acesso completo a todos os recursos
            </p>
          </div>

          <Card className="border-4 border-amber-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-amber-500 to-orange-600 text-white px-4 py-1 rounded-bl-lg">
              <span className="text-sm font-bold">MAIS POPULAR</span>
            </div>
            
            <CardHeader className="text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-amber-400 to-orange-600 p-4 rounded-2xl shadow-xl">
                  <Crown className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl mb-2">Premium</CardTitle>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold">R$ 24,90</span>
                <span className="text-gray-600 dark:text-gray-400">/mês</span>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-3 mb-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-green-100 dark:bg-green-900 p-1 rounded-full">
                      <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleSubscribe}
                disabled={isProcessing || user.isPremium}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-lg py-6"
              >
                {isProcessing ? (
                  'Processando...'
                ) : user.isPremium ? (
                  <>
                    <Crown className="w-5 h-5 mr-2" />
                    Assinatura Ativa
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Assinar Agora
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-gray-500 mt-4">
                Cancele quando quiser. Sem taxas ocultas.
              </p>
            </CardContent>
          </Card>

          {/* Compras Avulsas */}
          <div className="mt-12">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Compras Avulsas</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Compre apenas o que você precisa
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/dashboard/shop')}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-100 dark:bg-yellow-900 p-2 rounded-lg">
                      <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Pacotes de Moedas</CardTitle>
                      <CardDescription>R$ 4,90 a R$ 34,90</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/dashboard/shop')}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg">
                      <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Temas Especiais</CardTitle>
                      <CardDescription>R$ 9,90</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/dashboard/shop')}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-pink-100 dark:bg-pink-900 p-2 rounded-lg">
                      <Crown className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Avatares Raros</CardTitle>
                      <CardDescription>R$ 7,90</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => router.push('/dashboard/shop')}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
                      <Check className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Missões Extras</CardTitle>
                      <CardDescription>R$ 4,90</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>

            <Card className="mt-6 border-2 border-amber-400 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-lg">
                      <Crown className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Certificado Troféu de Ouro</CardTitle>
                      <CardDescription>Certificado digital especial exclusivo</CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg font-bold">
                    R$ 14,90
                  </Badge>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
