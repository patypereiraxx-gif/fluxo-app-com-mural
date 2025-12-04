"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Scale, TrendingDown, TrendingUp, Calendar, Target } from 'lucide-react';
import { getUser } from '@/lib/storage';

interface WeightEntry {
  date: string;
  weight: number;
  notes?: string;
}

export default function PesoPage() {
  const router = useRouter();
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [goalWeight, setGoalWeight] = useState('');

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/');
      return;
    }

    // Carregar dados do localStorage
    const savedEntries = localStorage.getItem('weight_entries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }

    const savedGoal = localStorage.getItem('weight_goal');
    if (savedGoal) {
      setGoalWeight(savedGoal);
    }
  }, [router]);

  const handleAddEntry = () => {
    if (!weight) return;

    const newEntry: WeightEntry = {
      date: new Date().toISOString(),
      weight: parseFloat(weight),
      notes
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('weight_entries', JSON.stringify(updatedEntries));

    setWeight('');
    setNotes('');
  };

  const handleSaveGoal = () => {
    if (goalWeight) {
      localStorage.setItem('weight_goal', goalWeight);
    }
  };

  const currentWeight = entries.length > 0 ? entries[0].weight : 0;
  const startWeight = entries.length > 0 ? entries[entries.length - 1].weight : 0;
  const weightLost = startWeight - currentWeight;
  const goalDifference = goalWeight ? currentWeight - parseFloat(goalWeight) : 0;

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
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Acompanhamento de Peso</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monitore sua evolução</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Peso Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-600" />
                <span className="text-3xl font-bold">{currentWeight.toFixed(1)}</span>
                <span className="text-gray-600 dark:text-gray-400">kg</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Peso Perdido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {weightLost >= 0 ? (
                  <TrendingDown className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingUp className="w-5 h-5 text-red-600" />
                )}
                <span className={`text-3xl font-bold ${weightLost >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {Math.abs(weightLost).toFixed(1)}
                </span>
                <span className="text-gray-600 dark:text-gray-400">kg</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Meta</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-600" />
                <span className="text-3xl font-bold">{goalWeight || '--'}</span>
                <span className="text-gray-600 dark:text-gray-400">kg</span>
              </div>
              {goalWeight && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Faltam {goalDifference.toFixed(1)} kg
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Formulário de Registro */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle>Registrar Peso</CardTitle>
            <CardDescription>Adicione uma nova medição</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="Ex: 75.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="notes">Observações (opcional)</Label>
                <Input
                  id="notes"
                  placeholder="Como você está se sentindo?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
            <Button 
              className="mt-4 bg-gradient-to-r from-emerald-500 to-teal-600"
              onClick={handleAddEntry}
            >
              Adicionar Registro
            </Button>
          </CardContent>
        </Card>

        {/* Definir Meta */}
        <Card className="mb-8 border-2 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20">
          <CardHeader>
            <CardTitle>Meta de Peso</CardTitle>
            <CardDescription>Defina seu objetivo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="goal">Peso desejado (kg)</Label>
                <Input
                  id="goal"
                  type="number"
                  step="0.1"
                  placeholder="Ex: 70.0"
                  value={goalWeight}
                  onChange={(e) => setGoalWeight(e.target.value)}
                />
              </div>
              <Button 
                className="mt-auto bg-gradient-to-r from-amber-500 to-orange-600"
                onClick={handleSaveGoal}
              >
                Salvar Meta
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Histórico */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Histórico de Medições</CardTitle>
            <CardDescription>Suas últimas pesagens</CardDescription>
          </CardHeader>
          <CardContent>
            {entries.length === 0 ? (
              <p className="text-center text-gray-500 py-8">Nenhum registro ainda. Adicione sua primeira medição!</p>
            ) : (
              <div className="space-y-4">
                {entries.map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="font-semibold">{entry.weight.toFixed(1)} kg</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(entry.date).toLocaleDateString('pt-BR')}
                        </p>
                        {entry.notes && (
                          <p className="text-sm text-gray-500 mt-1">{entry.notes}</p>
                        )}
                      </div>
                    </div>
                    {index < entries.length - 1 && (
                      <div className="flex items-center gap-2">
                        {entry.weight < entries[index + 1].weight ? (
                          <>
                            <TrendingDown className="w-5 h-5 text-green-600" />
                            <span className="text-green-600 font-semibold">
                              -{(entries[index + 1].weight - entry.weight).toFixed(1)} kg
                            </span>
                          </>
                        ) : (
                          <>
                            <TrendingUp className="w-5 h-5 text-red-600" />
                            <span className="text-red-600 font-semibold">
                              +{(entry.weight - entries[index + 1].weight).toFixed(1)} kg
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
