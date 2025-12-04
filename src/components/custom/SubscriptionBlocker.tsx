"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock, Sparkles, Check } from 'lucide-react';
import { getUser } from '@/lib/storage';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

interface SubscriptionBlockerProps {
  isOpen: boolean;
  trialExpired: boolean;
}

export default function SubscriptionBlocker({ isOpen, trialExpired }: SubscriptionBlockerProps) {
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = async () => {
    setIsLoading(true);
    
    try {
      const user = getUser();
      
      if (!user) {
        alert('Erro: usuário não encontrado');
        setIsLoading(false);
        return;
      }

      // Criar sessão de checkout
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          userEmail: user.email,
        }),
      });

      const data = await response.json();

      if (data.error) {
        alert('Erro ao criar sessão de checkout: ' + data.error);
        setIsLoading(false);
        return;
      }

      // Redirecionar para o Stripe Checkout
      const stripe = await stripePromise;
      
      if (stripe && data.sessionId) {
        const { error } = await stripe.redirectToCheckout({
          sessionId: data.sessionId,
        });

        if (error) {
          alert('Erro ao redirecionar para checkout: ' + error.message);
        }
      }
    } catch (error) {
      console.error('Erro ao processar assinatura:', error);
      alert('Erro ao processar assinatura');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="max-w-lg w-full border-2 shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-amber-400 to-orange-600 p-4 rounded-full">
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">
            {trialExpired ? 'Período de Teste Expirado' : 'Acesso Bloqueado'}
          </CardTitle>
          <CardDescription className="text-base">
            {trialExpired 
              ? 'Seu período de teste gratuito de 5 horas terminou. Assine agora para continuar aproveitando todos os recursos!'
              : 'Assine agora para acessar todos os recursos do app!'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Benefícios */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Acesso Ilimitado</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Use o app sem restrições de tempo
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Todos os Recursos Premium</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Gamificação, mural, certificados e muito mais
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Suporte Prioritário</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Atendimento rápido e personalizado
                </p>
              </div>
            </div>
          </div>

          {/* Preço */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 p-6 rounded-xl text-center">
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="text-4xl font-bold">R$ 29,90</span>
              <span className="text-gray-600 dark:text-gray-400">/mês</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Cancele quando quiser
            </p>
          </div>

          {/* Botão de Assinatura */}
          <Button
            onClick={handleSubscribe}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-lg py-6"
          >
            {isLoading ? (
              'Processando...'
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Assinar Agora
              </>
            )}
          </Button>

          <p className="text-xs text-center text-gray-500">
            Pagamento seguro processado pelo Stripe
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
