"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ChefHat, Clock, Flame, Apple } from 'lucide-react';

const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

const cardapioSemanal = {
  'Segunda': {
    cafeDaManha: {
      nome: 'Omelete com Aveia',
      ingredientes: ['2 ovos', '2 colheres de aveia', 'Tomate', 'Cebola'],
      calorias: 320,
      preparo: '15 min'
    },
    almoco: {
      nome: 'Frango Grelhado com Batata Doce',
      ingredientes: ['150g frango', '1 batata doce média', 'Salada verde'],
      calorias: 450,
      preparo: '30 min'
    },
    lanche: {
      nome: 'Iogurte com Granola',
      ingredientes: ['1 pote iogurte natural', '2 colheres granola', 'Frutas'],
      calorias: 180,
      preparo: '5 min'
    },
    jantar: {
      nome: 'Sopa de Legumes',
      ingredientes: ['Cenoura', 'Abóbora', 'Chuchu', 'Frango desfiado'],
      calorias: 280,
      preparo: '25 min'
    }
  },
  'Terça': {
    cafeDaManha: {
      nome: 'Tapioca com Queijo',
      ingredientes: ['3 colheres goma tapioca', 'Queijo branco', 'Tomate'],
      calorias: 290,
      preparo: '10 min'
    },
    almoco: {
      nome: 'Peixe Assado com Arroz Integral',
      ingredientes: ['150g peixe', '4 colheres arroz integral', 'Legumes'],
      calorias: 420,
      preparo: '35 min'
    },
    lanche: {
      nome: 'Frutas com Castanhas',
      ingredientes: ['1 maçã', '1 banana', '5 castanhas'],
      calorias: 200,
      preparo: '2 min'
    },
    jantar: {
      nome: 'Salada de Atum',
      ingredientes: ['1 lata atum', 'Alface', 'Tomate', 'Cenoura ralada'],
      calorias: 250,
      preparo: '10 min'
    }
  },
  'Quarta': {
    cafeDaManha: {
      nome: 'Panqueca de Banana',
      ingredientes: ['1 banana', '2 ovos', '1 colher aveia'],
      calorias: 310,
      preparo: '12 min'
    },
    almoco: {
      nome: 'Carne Moída com Legumes',
      ingredientes: ['150g carne moída', 'Cenoura', 'Vagem', 'Arroz'],
      calorias: 480,
      preparo: '30 min'
    },
    lanche: {
      nome: 'Vitamina de Frutas',
      ingredientes: ['1 banana', 'Morango', 'Leite', 'Aveia'],
      calorias: 220,
      preparo: '5 min'
    },
    jantar: {
      nome: 'Omelete de Legumes',
      ingredientes: ['3 ovos', 'Brócolis', 'Cenoura', 'Queijo'],
      calorias: 300,
      preparo: '15 min'
    }
  },
  'Quinta': {
    cafeDaManha: {
      nome: 'Pão Integral com Pasta de Amendoim',
      ingredientes: ['2 fatias pão integral', '2 colheres pasta amendoim', 'Banana'],
      calorias: 340,
      preparo: '5 min'
    },
    almoco: {
      nome: 'Frango ao Molho com Quinoa',
      ingredientes: ['150g frango', '4 colheres quinoa', 'Molho tomate caseiro'],
      calorias: 460,
      preparo: '35 min'
    },
    lanche: {
      nome: 'Biscoito Integral com Queijo',
      ingredientes: ['5 biscoitos integrais', '2 fatias queijo branco'],
      calorias: 190,
      preparo: '2 min'
    },
    jantar: {
      nome: 'Wrap de Frango',
      ingredientes: ['1 tortilha integral', 'Frango desfiado', 'Alface', 'Tomate'],
      calorias: 320,
      preparo: '10 min'
    }
  },
  'Sexta': {
    cafeDaManha: {
      nome: 'Mingau de Aveia',
      ingredientes: ['4 colheres aveia', 'Leite', 'Canela', 'Mel'],
      calorias: 280,
      preparo: '10 min'
    },
    almoco: {
      nome: 'Bife Grelhado com Purê',
      ingredientes: ['150g bife', 'Purê de batata', 'Salada'],
      calorias: 490,
      preparo: '30 min'
    },
    lanche: {
      nome: 'Smoothie Verde',
      ingredientes: ['Espinafre', 'Banana', 'Abacaxi', 'Água de coco'],
      calorias: 170,
      preparo: '5 min'
    },
    jantar: {
      nome: 'Pizza Fit de Frigideira',
      ingredientes: ['2 ovos', 'Queijo', 'Tomate', 'Orégano'],
      calorias: 310,
      preparo: '15 min'
    }
  },
  'Sábado': {
    cafeDaManha: {
      nome: 'Crepioca Recheada',
      ingredientes: ['1 ovo', '2 colheres tapioca', 'Queijo', 'Peito peru'],
      calorias: 300,
      preparo: '10 min'
    },
    almoco: {
      nome: 'Macarrão Integral com Frango',
      ingredientes: ['100g macarrão integral', 'Frango', 'Molho tomate', 'Legumes'],
      calorias: 470,
      preparo: '25 min'
    },
    lanche: {
      nome: 'Salada de Frutas',
      ingredientes: ['Mamão', 'Melancia', 'Uva', 'Hortelã'],
      calorias: 150,
      preparo: '8 min'
    },
    jantar: {
      nome: 'Sanduíche Natural',
      ingredientes: ['Pão integral', 'Frango', 'Alface', 'Cenoura', 'Cream cheese'],
      calorias: 340,
      preparo: '10 min'
    }
  },
  'Domingo': {
    cafeDaManha: {
      nome: 'Ovos Mexidos com Torrada',
      ingredientes: ['3 ovos', '2 torradas integrais', 'Tomate', 'Orégano'],
      calorias: 330,
      preparo: '12 min'
    },
    almoco: {
      nome: 'Frango Assado com Legumes',
      ingredientes: ['150g frango', 'Batata', 'Cenoura', 'Brócolis'],
      calorias: 440,
      preparo: '40 min'
    },
    lanche: {
      nome: 'Bolo de Caneca Fit',
      ingredientes: ['1 ovo', '2 colheres aveia', 'Cacau', 'Adoçante'],
      calorias: 180,
      preparo: '5 min'
    },
    jantar: {
      nome: 'Caldo Verde',
      ingredientes: ['Couve', 'Batata', 'Linguiça de frango', 'Alho'],
      calorias: 290,
      preparo: '20 min'
    }
  }
};

export default function CardapioPage() {
  const router = useRouter();
  const [selectedDay, setSelectedDay] = useState('Segunda');

  const dayMenu = cardapioSemanal[selectedDay as keyof typeof cardapioSemanal];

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
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Cardápio Semanal</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Planeje suas refeições</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Seletor de Dias */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {weekDays.map((day) => (
            <Button
              key={day}
              variant={selectedDay === day ? "default" : "outline"}
              className={selectedDay === day ? "bg-gradient-to-r from-emerald-500 to-teal-600" : ""}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </Button>
          ))}
        </div>

        {/* Refeições do Dia */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Café da Manhã */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20">
              <CardTitle className="flex items-center gap-2">
                <Apple className="w-5 h-5 text-amber-600" />
                Café da Manhã
              </CardTitle>
              <CardDescription className="font-bold text-lg text-gray-900 dark:text-gray-100">
                {dayMenu.cafeDaManha.nome}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{dayMenu.cafeDaManha.preparo}</span>
                  <Flame className="w-4 h-4 text-orange-500 ml-auto" />
                  <span className="font-bold">{dayMenu.cafeDaManha.calorias} kcal</span>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Ingredientes:</p>
                  <ul className="space-y-1">
                    {dayMenu.cafeDaManha.ingredientes.map((ing, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Almoço */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20">
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-emerald-600" />
                Almoço
              </CardTitle>
              <CardDescription className="font-bold text-lg text-gray-900 dark:text-gray-100">
                {dayMenu.almoco.nome}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{dayMenu.almoco.preparo}</span>
                  <Flame className="w-4 h-4 text-orange-500 ml-auto" />
                  <span className="font-bold">{dayMenu.almoco.calorias} kcal</span>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Ingredientes:</p>
                  <ul className="space-y-1">
                    {dayMenu.almoco.ingredientes.map((ing, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lanche */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20">
              <CardTitle className="flex items-center gap-2">
                <Apple className="w-5 h-5 text-pink-600" />
                Lanche
              </CardTitle>
              <CardDescription className="font-bold text-lg text-gray-900 dark:text-gray-100">
                {dayMenu.lanche.nome}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{dayMenu.lanche.preparo}</span>
                  <Flame className="w-4 h-4 text-orange-500 ml-auto" />
                  <span className="font-bold">{dayMenu.lanche.calorias} kcal</span>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Ingredientes:</p>
                  <ul className="space-y-1">
                    {dayMenu.lanche.ingredientes.map((ing, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Jantar */}
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20">
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-blue-600" />
                Jantar
              </CardTitle>
              <CardDescription className="font-bold text-lg text-gray-900 dark:text-gray-100">
                {dayMenu.jantar.nome}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{dayMenu.jantar.preparo}</span>
                  <Flame className="w-4 h-4 text-orange-500 ml-auto" />
                  <span className="font-bold">{dayMenu.jantar.calorias} kcal</span>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Ingredientes:</p>
                  <ul className="space-y-1">
                    {dayMenu.jantar.ingredientes.map((ing, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Total do Dia */}
        <Card className="mt-6 border-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Total de Calorias do Dia</p>
                <p className="text-3xl font-bold">
                  {dayMenu.cafeDaManha.calorias + dayMenu.almoco.calorias + dayMenu.lanche.calorias + dayMenu.jantar.calorias} kcal
                </p>
              </div>
              <Flame className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
