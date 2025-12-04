import { NextRequest, NextResponse } from 'next/server';

// Força a rota a ser dinâmica (não pré-renderizada no build)
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Assinatura do webhook ausente' },
      { status: 400 }
    );
  }

  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.error('STRIPE_WEBHOOK_SECRET não está definida');
    return NextResponse.json(
      { error: 'Configuração do webhook ausente' },
      { status: 500 }
    );
  }

  // Import dinâmico para evitar execução durante o build
  const { getStripe } = await import('@/lib/stripe');
  const Stripe = (await import('stripe')).default;

  let event: import('stripe').Stripe.Event;

  try {
    // Obter instância do Stripe (verificação lazy em runtime)
    const stripe = getStripe();
    
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error('Erro ao verificar webhook:', error);
    return NextResponse.json(
      { error: 'Webhook inválido' },
      { status: 400 }
    );
  }

  // Processar eventos do Stripe
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as import('stripe').Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const subscriptionId = session.subscription as string;

      if (userId && subscriptionId) {
        // Aqui você salvaria no banco de dados (Supabase)
        // Por enquanto, o frontend atualiza via localStorage quando detecta session_id
        console.log('✅ Assinatura ativada:', { userId, subscriptionId });
      }
      break;
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as import('stripe').Stripe.Subscription;
      const userId = subscription.metadata?.userId;

      if (userId) {
        console.log('✅ Assinatura atualizada:', {
          userId,
          status: subscription.status,
        });
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as import('stripe').Stripe.Subscription;
      const userId = subscription.metadata?.userId;

      if (userId) {
        console.log('⚠️ Assinatura cancelada:', { userId });
      }
      break;
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as import('stripe').Stripe.Invoice;
      const subscriptionId = invoice.subscription as string;
      
      console.log('❌ Pagamento falhou:', { subscriptionId });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
