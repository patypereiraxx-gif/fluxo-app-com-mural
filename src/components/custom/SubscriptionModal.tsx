'use client';

import { useState } from 'react';
import { X, Check, Crown, Sparkles } from 'lucide-react';
import { activatePremium } from '@/lib/storage';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  trialExpired?: boolean;
}

export default function SubscriptionModal({ isOpen, onClose, trialExpired = false }: SubscriptionModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = async () => {
    setLoading(true);
    
    // Simular processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Ativar premium por 1 mês
    activatePremium(1);
    
    setLoading(false);
    
    // Recarregar a página para atualizar o status
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border border-purple-500/30 rounded-2xl max-w-2xl w-full shadow-2xl shadow-purple-500/20 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative p-6 border-b border-purple-500/20">
          {!trialExpired && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Assine Agora</h2>
              <p className="text-purple-300 text-sm">Desbloqueie todo o conteúdo</p>
            </div>
          </div>
          
          {trialExpired && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-300 text-sm font-medium">
                ⏰ Seu período de teste gratuito de 5 horas expirou. Assine agora para continuar usando o app!
              </p>
            </div>
          )}
        </div>

        {/* Plano */}
        <div className="p-6">
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-2 border-purple-500 rounded-xl p-6 relative overflow-hidden">
            {/* Badge Popular */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                MELHOR ESCOLHA
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Plano Mensal Premium</h3>
            
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-bold text-white">R$ 29,90</span>
              <span className="text-gray-400">/mês</span>
            </div>

            {/* Benefícios */}
            <div className="space-y-3 mb-6">
              {[
                'Acesso ilimitado a todos os recursos',
                'Cardápio semanal personalizado',
                'Planilha de acompanhamento completa',
                'Desafio 21 dias com suporte',
                'Comunidade exclusiva',
                'Guia completo de ansiedade',
                'Receitas rápidas e baratas',
                'Lista de compras inteligente',
                'Planner imprimível',
                'Bônus de relaxamento e foco',
                'Atualizações prioritárias',
                'Suporte premium',
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-1 bg-purple-500/20 rounded-full mt-0.5">
                    <Check className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Botão de Assinatura */}
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-purple-500/50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processando...
                </span>
              ) : (
                'Assinar Agora'
              )}
            </button>

            <p className="text-center text-gray-400 text-xs mt-4">
              Cancele quando quiser. Sem compromisso.
            </p>
          </div>

          {/* Garantia */}
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-green-300 text-sm text-center">
              ✅ <strong>Garantia de 7 dias:</strong> Se não gostar, devolvemos seu dinheiro!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
