"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Coins, 
  Palette, 
  User, 
  Target, 
  Award,
  ArrowLeft,
  ShoppingCart,
  Crown,
  Sparkles
} from 'lucide-react';
import { getUser, addCoins, savePurchase, hasItem } from '@/lib/storage';
import type { User, ShopItem } from '@/lib/types';

export default function ShopPage() {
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

  const handlePurchase = async (item: ShopItem) => {
    if (!user) return;

    setIsProcessing(true);

    // Simular processamento de pagamento
    setTimeout(() => {
      if (item.type === 'coins' && item.value) {
        addCoins(item.value);
      } else {
        savePurchase({
          id: Date.now().toString(),
          userId: user.id,
          itemId: item.id,
          itemType: item.type,
          amount: item.price,
          purchasedAt: new Date().toISOString(),
        });
      }

      const updatedUser = getUser();
      setUser(updatedUser);
      setIsProcessing(false);
      
      alert(`✅ ${item.name} comprado com sucesso!`);
    }, 1500);
  };

  if (!user) return null;

  const coinPackages: ShopItem[] = [
    {
      id: 'coins-100',
      type: 'coins',
      name: '100 Moedas',
      description: 'Pacote básico de moedas',
      price: 4.90,
      icon: '🪙',
      value: 100,
    },
    {
      id: 'coins-300',
      type: 'coins',
      name: '300 Moedas',
      description: 'Pacote popular de moedas',
      price: 12.90,
      icon: '💰',
      value: 300,
    },
    {
      id: 'coins-500',
      type: 'coins',
      name: '500 Moedas',
      description: 'Melhor valor!',
      price: 19.90,
      icon: '💎',
      value: 500,
    },
    {
      id: 'coins-1000',
      type: 'coins',
      name: '1000 Moedas',
      description: 'Pacote premium de moedas',
      price: 34.90,
      icon: '👑',
      value: 1000,
    },
  ];

  const themes: ShopItem[] = [
    {
      id: 'theme-ocean',
      type: 'theme',
      name: 'Tema Oceano',
      description: 'Tons azuis e relaxantes',
      price: 9.90,
      icon: '🌊',
    },
    {
      id: 'theme-sunset',
      type: 'theme',
      name: 'Tema Pôr do Sol',
      description: 'Cores quentes e vibrantes',
      price: 9.90,
      icon: '🌅',
    },
    {
      id: 'theme-forest',
      type: 'theme',
      name: 'Tema Floresta',
      description: 'Verde natural e calmo',
      price: 9.90,
      icon: '🌲',
    },
    {
      id: 'theme-galaxy',
      type: 'theme',
      name: 'Tema Galáxia',
      description: 'Roxo espacial e místico',
      price: 9.90,
      icon: '🌌',
      isPremiumOnly: true,
    },
  ];

  const avatars: ShopItem[] = [
    {
      id: 'avatar-warrior',
      type: 'avatar',
      name: 'Guerreiro da Saúde',
      description: 'Avatar raro de guerreiro',
      price: 7.90,
      icon: '⚔️',
    },
    {
      id: 'avatar-chef',
      type: 'avatar',
      name: 'Chef Master',
      description: 'Avatar épico de chef',
      price: 7.90,
      icon: '👨‍🍳',
    },
    {
      id: 'avatar-ninja',
      type: 'avatar',
      name: 'Ninja Nutricional',
      description: 'Avatar lendário ninja',
      price: 7.90,
      icon: '🥷',
    },
    {
      id: 'avatar-dragon',
      type: 'avatar',
      name: 'Dragão Dourado',
      description: 'Avatar lendário exclusivo',
      price: 7.90,
      icon: '🐉',
      isPremiumOnly: true,
    },
  ];

  const missions: ShopItem[] = [
    {
      id: 'mission-marathon',
      type: 'mission',
      name: 'Maratona de 7 Dias',
      description: 'Complete 7 dias seguidos',
      price: 4.90,
      icon: '🏃',
    },
    {
      id: 'mission-chef',
      type: 'mission',
      name: 'Desafio do Chef',
      description: 'Prepare 10 refeições saudáveis',
      price: 4.90,
      icon: '🍳',
    },
    {
      id: 'mission-social',
      type: 'mission',
      name: 'Influencer Saudável',
      description: 'Faça 20 posts no mural',
      price: 4.90,
      icon: '📱',
    },
  ];

  const certificates: ShopItem[] = [
    {
      id: 'cert-gold',
      type: 'certificate',
      name: 'Troféu de Ouro',
      description: 'Certificado digital especial exclusivo',
      price: 14.90,
      icon: '🏆',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push('/dashboard')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Loja</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Compre itens e recursos especiais
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-900 px-4 py-2 rounded-full">
              <Coins className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span className="font-bold">{user.coins || 0}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="coins" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="coins">
              <Coins className="w-4 h-4 mr-2" />
              Moedas
            </TabsTrigger>
            <TabsTrigger value="themes">
              <Palette className="w-4 h-4 mr-2" />
              Temas
            </TabsTrigger>
            <TabsTrigger value="avatars">
              <User className="w-4 h-4 mr-2" />
              Avatares
            </TabsTrigger>
            <TabsTrigger value="missions">
              <Target className="w-4 h-4 mr-2" />
              Missões
            </TabsTrigger>
            <TabsTrigger value="certificates">
              <Award className="w-4 h-4 mr-2" />
              Certificados
            </TabsTrigger>
          </TabsList>

          {/* Pacotes de Moedas */}
          <TabsContent value="coins">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coinPackages.map((item) => (
                <Card key={item.id} className="border-2 hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="text-6xl mb-3">{item.icon}</div>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <span className="text-3xl font-bold">R$ {item.price.toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={() => handlePurchase(item)}
                      disabled={isProcessing}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Comprar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Temas */}
          <TabsContent value="themes">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {themes.map((item) => (
                <Card key={item.id} className="border-2 hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="text-6xl mb-3">{item.icon}</div>
                    {item.isPremiumOnly && (
                      <Badge className="mb-2 bg-amber-500">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <span className="text-3xl font-bold">R$ {item.price.toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={() => handlePurchase(item)}
                      disabled={isProcessing || hasItem(item.id) || (item.isPremiumOnly && !user.isPremium)}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                    >
                      {hasItem(item.id) ? (
                        'Já possui'
                      ) : item.isPremiumOnly && !user.isPremium ? (
                        'Requer Premium'
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Comprar
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Avatares */}
          <TabsContent value="avatars">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {avatars.map((item) => (
                <Card key={item.id} className="border-2 hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="text-6xl mb-3">{item.icon}</div>
                    {item.isPremiumOnly && (
                      <Badge className="mb-2 bg-amber-500">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <span className="text-3xl font-bold">R$ {item.price.toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={() => handlePurchase(item)}
                      disabled={isProcessing || hasItem(item.id) || (item.isPremiumOnly && !user.isPremium)}
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
                    >
                      {hasItem(item.id) ? (
                        'Já possui'
                      ) : item.isPremiumOnly && !user.isPremium ? (
                        'Requer Premium'
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Comprar
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Missões */}
          <TabsContent value="missions">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missions.map((item) => (
                <Card key={item.id} className="border-2 hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="text-6xl mb-3">{item.icon}</div>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <span className="text-3xl font-bold">R$ {item.price.toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={() => handlePurchase(item)}
                      disabled={isProcessing || hasItem(item.id)}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                    >
                      {hasItem(item.id) ? (
                        'Já possui'
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Comprar
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Certificados */}
          <TabsContent value="certificates">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((item) => (
                <Card key={item.id} className="border-4 border-amber-500 hover:shadow-2xl transition-shadow bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
                  <CardHeader className="text-center">
                    <div className="text-6xl mb-3">{item.icon}</div>
                    <Badge className="mb-2 bg-amber-500 text-lg">
                      <Sparkles className="w-4 h-4 mr-1" />
                      Exclusivo
                    </Badge>
                    <CardTitle className="text-2xl">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-4">
                      <span className="text-4xl font-bold text-amber-600">R$ {item.price.toFixed(2)}</span>
                    </div>
                    <Button
                      onClick={() => handlePurchase(item)}
                      disabled={isProcessing || hasItem(item.id)}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-lg py-6"
                    >
                      {hasItem(item.id) ? (
                        'Já possui'
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Comprar Agora
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
