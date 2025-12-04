"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Apple, Trophy, Heart, Sparkles } from 'lucide-react';
import { saveUser, getUser } from '@/lib/storage';
import type { User } from '@/lib/types';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const user = getUser();
    if (user) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    
    // Simular login (em produção, validar credenciais)
    setTimeout(() => {
      const user: User = {
        id: Date.now().toString(),
        name: email.split('@')[0],
        email,
        createdAt: new Date().toISOString(),
        level: 1,
        xp: 0,
        badges: [],
        streak: 0,
        coins: 0,
        isPremium: false,
        purchasedItems: [],
      };
      
      saveUser(user);
      router.push('/dashboard');
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    
    setTimeout(() => {
      const user: User = {
        id: Date.now().toString(),
        name,
        email,
        createdAt: new Date().toISOString(),
        level: 1,
        xp: 0,
        badges: [{
          id: 'welcome',
          name: 'Bem-vindo!',
          description: 'Iniciou sua jornada',
          icon: '🎉',
          unlockedAt: new Date().toISOString(),
        }],
        streak: 0,
        coins: 50, // Moedas iniciais de boas-vindas
        isPremium: false,
        purchasedItems: [],
      };
      
      saveUser(user);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-4 rounded-2xl shadow-2xl">
              <Apple className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            NutriQuest
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Transforme sua alimentação em uma jornada épica! Acompanhe refeições, compartilhe conquistas e alcance seus objetivos.
          </p>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg">
              <Trophy className="w-8 h-8 text-amber-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Gamificação</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Níveis, badges e missões diárias</p>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg">
              <Heart className="w-8 h-8 text-rose-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Mural Pessoal</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Compartilhe sentimentos e evolução</p>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-lg">
              <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Certificados</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Conquiste medalhas e relatórios</p>
            </div>
          </div>
        </div>

        {/* Auth Forms */}
        <div className="max-w-md mx-auto">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Entrar</TabsTrigger>
              <TabsTrigger value="register">Cadastrar</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle>Bem-vindo de volta!</CardTitle>
                  <CardDescription>Entre para continuar sua jornada</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input 
                        id="login-email" 
                        name="email"
                        type="email" 
                        placeholder="seu@email.com" 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password">Senha</Label>
                      <Input 
                        id="login-password" 
                        name="password"
                        type="password" 
                        placeholder="••••••••" 
                        required 
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Entrando...' : 'Entrar'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="register">
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle>Comece sua jornada!</CardTitle>
                  <CardDescription>Crie sua conta e transforme sua alimentação</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="register-name">Nome</Label>
                      <Input 
                        id="register-name" 
                        name="name"
                        type="text" 
                        placeholder="Seu nome" 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-email">Email</Label>
                      <Input 
                        id="register-email" 
                        name="email"
                        type="email" 
                        placeholder="seu@email.com" 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-password">Senha</Label>
                      <Input 
                        id="register-password" 
                        name="password"
                        type="password" 
                        placeholder="••••••••" 
                        required 
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Criando conta...' : 'Criar conta'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
