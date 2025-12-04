"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, ShoppingCart, Printer } from 'lucide-react';

const categorias = {
  'Proteínas': [
    'Frango (peito)',
    'Ovos',
    'Atum em lata',
    'Carne moída',
    'Peixe (tilápia)',
    'Queijo branco',
    'Iogurte natural'
  ],
  'Carboidratos': [
    'Arroz integral',
    'Batata doce',
    'Aveia',
    'Tapioca',
    'Pão integral',
    'Macarrão integral',
    'Quinoa'
  ],
  'Vegetais': [
    'Alface',
    'Tomate',
    'Cenoura',
    'Brócolis',
    'Chuchu',
    'Abóbora',
    'Couve',
    'Espinafre'
  ],
  'Frutas': [
    'Banana',
    'Maçã',
    'Mamão',
    'Melancia',
    'Morango',
    'Abacaxi',
    'Uva'
  ],
  'Temperos e Outros': [
    'Alho',
    'Cebola',
    'Azeite',
    'Limão',
    'Sal',
    'Pimenta',
    'Orégano',
    'Mel',
    'Canela'
  ],
  'Bebidas': [
    'Água (2L)',
    'Leite',
    'Água de coco',
    'Chá verde'
  ]
};

export default function ListaComprasPage() {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = (item: string) => {
    setSelectedItems(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b print:hidden">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-2 rounded-xl">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Lista de Compras Inteligente</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Marque os itens que precisa</p>
                </div>
              </div>
            </div>
            <Button onClick={handlePrint} className="bg-gradient-to-r from-emerald-500 to-teal-600">
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Contador */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white print:hidden">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Itens Selecionados</p>
                <p className="text-3xl font-bold">{selectedItems.length}</p>
              </div>
              <ShoppingCart className="w-12 h-12 opacity-80" />
            </div>
          </CardContent>
        </Card>

        {/* Dica */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 print:hidden">
          <CardHeader>
            <CardTitle>💡 Dica de Economia</CardTitle>
            <CardDescription>
              Compre apenas o necessário para a semana. Evite desperdício e economize!
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Lista por Categorias */}
        <div className="space-y-6">
          {Object.entries(categorias).map(([categoria, itens]) => (
            <Card key={categoria} className="border-2">
              <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20">
                <CardTitle>{categoria}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {itens.map((item) => (
                    <div key={item} className="flex items-center space-x-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                      <Checkbox
                        id={item}
                        checked={selectedItems.includes(item)}
                        onCheckedChange={() => toggleItem(item)}
                      />
                      <label
                        htmlFor={item}
                        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer ${
                          selectedItems.includes(item) ? 'line-through text-gray-500' : ''
                        }`}
                      >
                        {item}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Versão para Impressão */}
        <div className="hidden print:block">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Lista de Compras Saudável</h1>
            <p className="text-gray-600">NutriQuest - Seu guia de alimentação saudável</p>
          </div>

          {selectedItems.length > 0 ? (
            <div className="space-y-6">
              {Object.entries(categorias).map(([categoria, itens]) => {
                const selectedInCategory = itens.filter(item => selectedItems.includes(item));
                if (selectedInCategory.length === 0) return null;

                return (
                  <div key={categoria} className="mb-6">
                    <h2 className="text-xl font-bold mb-3 border-b-2 border-emerald-500 pb-2">{categoria}</h2>
                    <ul className="space-y-2">
                      {selectedInCategory.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-gray-400 rounded"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500">Nenhum item selecionado. Marque os itens que deseja comprar antes de imprimir.</p>
          )}
        </div>
      </div>
    </div>
  );
}
