"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ChefHat, Clock, Flame, DollarSign } from 'lucide-react';

const receitas = [
  {
    id: 1,
    nome: 'Omelete de Forno Rápido',
    categoria: 'Café da Manhã',
    tempo: '15 min',
    calorias: 280,
    custo: 'R$ 3,50',
    ingredientes: ['3 ovos', '50ml leite', 'Queijo ralado', 'Tomate', 'Sal e orégano'],
    preparo: [
      'Bata os ovos com o leite',
      'Adicione queijo, tomate picado, sal e orégano',
      'Despeje em forma untada',
      'Leve ao forno médio por 12 minutos'
    ]
  },
  {
    id: 2,
    nome: 'Wrap de Frango Desfiado',
    categoria: 'Almoço/Jantar',
    tempo: '10 min',
    calorias: 320,
    custo: 'R$ 4,00',
    ingredientes: ['1 tortilha integral', '100g frango desfiado', 'Alface', 'Tomate', 'Iogurte natural'],
    preparo: [
      'Aqueça a tortilha',
      'Espalhe o iogurte',
      'Adicione frango, alface e tomate',
      'Enrole e sirva'
    ]
  },
  {
    id: 3,
    nome: 'Panqueca de Banana (2 ingredientes)',
    categoria: 'Lanche',
    tempo: '8 min',
    calorias: 200,
    custo: 'R$ 1,50',
    ingredientes: ['1 banana madura', '2 ovos'],
    preparo: [
      'Amasse a banana com um garfo',
      'Misture com os ovos',
      'Despeje pequenas porções na frigideira',
      'Vire quando dourar'
    ]
  },
  {
    id: 4,
    nome: 'Salada de Atum Completa',
    categoria: 'Almoço/Jantar',
    tempo: '10 min',
    calorias: 250,
    custo: 'R$ 5,00',
    ingredientes: ['1 lata atum', 'Alface', 'Tomate', 'Cenoura ralada', 'Milho', 'Azeite e limão'],
    preparo: [
      'Lave e pique os vegetais',
      'Misture com o atum escorrido',
      'Tempere com azeite, limão e sal',
      'Sirva imediatamente'
    ]
  },
  {
    id: 5,
    nome: 'Vitamina Energética',
    categoria: 'Lanche',
    tempo: '5 min',
    calorias: 220,
    custo: 'R$ 3,00',
    ingredientes: ['1 banana', '200ml leite', '2 colheres aveia', '1 colher mel'],
    preparo: [
      'Coloque todos os ingredientes no liquidificador',
      'Bata até ficar homogêneo',
      'Sirva gelado'
    ]
  },
  {
    id: 6,
    nome: 'Tapioca Recheada',
    categoria: 'Café da Manhã',
    tempo: '10 min',
    calorias: 290,
    custo: 'R$ 2,50',
    ingredientes: ['3 colheres goma tapioca', 'Queijo branco', 'Tomate', 'Orégano'],
    preparo: [
      'Espalhe a goma na frigideira quente',
      'Quando firmar, adicione queijo e tomate',
      'Dobre ao meio',
      'Sirva quente'
    ]
  },
  {
    id: 7,
    nome: 'Sopa de Legumes Express',
    categoria: 'Jantar',
    tempo: '20 min',
    calorias: 180,
    custo: 'R$ 4,50',
    ingredientes: ['Cenoura', 'Batata', 'Chuchu', 'Caldo de legumes', 'Temperos'],
    preparo: [
      'Pique todos os legumes',
      'Cozinhe em água com caldo',
      'Tempere a gosto',
      'Sirva quente'
    ]
  },
  {
    id: 8,
    nome: 'Iogurte com Granola e Frutas',
    categoria: 'Lanche',
    tempo: '3 min',
    calorias: 180,
    custo: 'R$ 3,50',
    ingredientes: ['1 pote iogurte natural', '2 colheres granola', 'Frutas picadas', 'Mel'],
    preparo: [
      'Coloque o iogurte em uma tigela',
      'Adicione a granola',
      'Decore com frutas',
      'Regue com mel'
    ]
  },
  {
    id: 9,
    nome: 'Frango Grelhado Simples',
    categoria: 'Almoço/Jantar',
    tempo: '15 min',
    calorias: 300,
    custo: 'R$ 5,50',
    ingredientes: ['150g peito de frango', 'Alho', 'Limão', 'Sal', 'Pimenta'],
    preparo: [
      'Tempere o frango com alho, limão, sal e pimenta',
      'Deixe marinar por 10 minutos',
      'Grelhe em fogo médio',
      'Sirva com salada'
    ]
  },
  {
    id: 10,
    nome: 'Bolo de Caneca Fit',
    categoria: 'Lanche',
    tempo: '5 min',
    calorias: 150,
    custo: 'R$ 1,50',
    ingredientes: ['1 ovo', '2 colheres aveia', '1 colher cacau', 'Adoçante', 'Fermento'],
    preparo: [
      'Misture todos os ingredientes em uma caneca',
      'Leve ao micro-ondas por 2 minutos',
      'Deixe esfriar um pouco',
      'Sirva na própria caneca'
    ]
  }
];

export default function ReceitasPage() {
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
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Receitas Rápidas e Baratas</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Substitua lanches não saudáveis</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Introdução */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">Receitas Práticas para o Dia a Dia</CardTitle>
            <CardDescription className="text-base">
              Todas as receitas são rápidas, baratas e saudáveis. Perfeitas para substituir lanches processados!
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Grid de Receitas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {receitas.map((receita) => (
            <Card key={receita.id} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{receita.nome}</CardTitle>
                    <Badge variant="secondary" className="mt-2">
                      {receita.categoria}
                    </Badge>
                  </div>
                  <ChefHat className="w-6 h-6 text-emerald-600" />
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-4">
                  {/* Informações */}
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex flex-col items-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <Clock className="w-4 h-4 text-blue-600 mb-1" />
                      <span className="text-xs">{receita.tempo}</span>
                    </div>
                    <div className="flex flex-col items-center p-2 bg-orange-50 dark:bg-orange-900/20 rounded">
                      <Flame className="w-4 h-4 text-orange-600 mb-1" />
                      <span className="text-xs">{receita.calorias} kcal</span>
                    </div>
                    <div className="flex flex-col items-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                      <DollarSign className="w-4 h-4 text-green-600 mb-1" />
                      <span className="text-xs">{receita.custo}</span>
                    </div>
                  </div>

                  {/* Ingredientes */}
                  <div>
                    <p className="font-semibold text-sm mb-2">Ingredientes:</p>
                    <ul className="space-y-1">
                      {receita.ingredientes.map((ing, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Modo de Preparo */}
                  <div>
                    <p className="font-semibold text-sm mb-2">Modo de Preparo:</p>
                    <ol className="space-y-1">
                      {receita.preparo.map((passo, idx) => (
                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">
                          {idx + 1}. {passo}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dica Final */}
        <Card className="mt-8 border-2 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20">
          <CardHeader>
            <CardTitle>💡 Dica de Ouro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 dark:text-gray-300">
              <strong>Prepare com antecedência:</strong> Nos finais de semana, prepare algumas dessas receitas 
              e deixe prontas na geladeira. Assim você sempre terá uma opção saudável quando bater a fome!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
