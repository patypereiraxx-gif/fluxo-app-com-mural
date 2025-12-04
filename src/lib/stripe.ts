import Stripe from 'stripe';

// Price ID fornecido pelo usuário
export const STRIPE_PRICE_ID = 'price_1SagqCLw1kFXLZnfPORyrJuq';

// Instância do Stripe (lazy initialization)
let stripeInstance: Stripe | null = null;

// Função lazy para obter instância do Stripe (só verifica env var quando chamada em runtime)
export function getStripe(): Stripe {
  // Se já existe instância, retorna
  if (stripeInstance) {
    return stripeInstance;
  }

  // Verifica se a chave existe
  const secretKey = process.env.STRIPE_SECRET_KEY;
  
  // Se não houver chave, cria instância com chave vazia (vai falhar em runtime se usado)
  // Isso evita erro durante o build
  if (!secretKey) {
    console.warn('⚠️ STRIPE_SECRET_KEY não definida');
    // Cria com chave vazia - vai falhar se tentar usar, mas não quebra o build
    stripeInstance = new Stripe('sk_test_placeholder', {
      apiVersion: '2024-12-18.acacia',
      typescript: true,
    });
    return stripeInstance;
  }

  // Cria e armazena a instância real
  stripeInstance = new Stripe(secretKey, {
    apiVersion: '2024-12-18.acacia',
    typescript: true,
  });

  return stripeInstance;
}
