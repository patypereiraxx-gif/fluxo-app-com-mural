"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ArrowLeft, Camera, Plus, Check, Utensils } from 'lucide-react';
import { getUser, getTodayChecklist, saveChecklist, addXP, updateMission } from '@/lib/storage';
import type { DailyChecklist, ChecklistItem } from '@/lib/types';

export default function ChecklistPage() {
  const router = useRouter();
  const [checklist, setChecklist] = useState<DailyChecklist | null>(null);
  const [isAddingMeal, setIsAddingMeal] = useState(false);
  const [newMeal, setNewMeal] = useState({
    label: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.push('/');
      return;
    }

    let todayChecklist = getTodayChecklist(user.id);
    
    if (!todayChecklist) {
      // Criar checklist do dia
      todayChecklist = {
        id: `${user.id}-${new Date().toISOString().split('T')[0]}`,
        userId: user.id,
        date: new Date().toISOString().split('T')[0],
        items: [
          { id: '1', label: 'Café da manhã', completed: false },
          { id: '2', label: 'Lanche da manhã', completed: false },
          { id: '3', label: 'Almoço', completed: false },
          { id: '4', label: 'Lanche da tarde', completed: false },
          { id: '5', label: 'Jantar', completed: false },
          { id: '6', label: 'Ceia', completed: false },
        ],
        completed: false,
      };
      saveChecklist(todayChecklist);
    }
    
    setChecklist(todayChecklist);
  }, [router]);

  const handleToggleItem = (itemId: string) => {
    if (!checklist) return;

    const updatedItems = checklist.items.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed, time: new Date().toISOString() } : item
    );

    const allCompleted = updatedItems.every(item => item.completed);
    const updatedChecklist = {
      ...checklist,
      items: updatedItems,
      completed: allCompleted,
    };

    saveChecklist(updatedChecklist);
    setChecklist(updatedChecklist);

    // Adicionar XP
    if (!checklist.items.find(i => i.id === itemId)?.completed) {
      addXP(10);
      
      // Atualizar missão
      const completedCount = updatedItems.filter(i => i.completed).length;
      updateMission('1', completedCount > 0 ? 1 : 0);
    }
  };

  const handleAddMeal = () => {
    if (!checklist || !newMeal.label) return;

    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      label: newMeal.label,
      completed: false,
      calories: newMeal.calories ? parseInt(newMeal.calories) : undefined,
      protein: newMeal.protein ? parseInt(newMeal.protein) : undefined,
      carbs: newMeal.carbs ? parseInt(newMeal.carbs) : undefined,
      fat: newMeal.fat ? parseInt(newMeal.fat) : undefined,
    };

    const updatedChecklist = {
      ...checklist,
      items: [...checklist.items, newItem],
    };

    saveChecklist(updatedChecklist);
    setChecklist(updatedChecklist);
    setIsAddingMeal(false);
    setNewMeal({ label: '', calories: '', protein: '', carbs: '', fat: '' });
  };

  const handlePhotoUpload = (itemId: string) => {
    // Simular upload de foto
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && checklist) {
        const reader = new FileReader();
        reader.onload = () => {
          const updatedItems = checklist.items.map(item =>
            item.id === itemId ? { ...item, photo: reader.result as string } : item
          );
          const updatedChecklist = { ...checklist, items: updatedItems };
          saveChecklist(updatedChecklist);
          setChecklist(updatedChecklist);
          addXP(5);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  if (!checklist) return null;

  const completedCount = checklist.items.filter(i => i.completed).length;
  const totalCount = checklist.items.length;
  const progress = (completedCount / totalCount) * 100;

  // Calcular totais nutricionais
  const totals = checklist.items.reduce(
    (acc, item) => {
      if (item.completed) {
        acc.calories += item.calories || 0;
        acc.protein += item.protein || 0;
        acc.carbs += item.carbs || 0;
        acc.fat += item.fat || 0;
      }
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Checklist Diário</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Card */}
        <Card className="mb-6 border-2 shadow-xl">
          <CardHeader>
            <CardTitle>Progresso do Dia</CardTitle>
            <CardDescription>
              {completedCount} de {totalCount} refeições registradas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            {checklist.completed && (
              <div className="mt-4 p-4 bg-green-100 dark:bg-green-900 rounded-lg flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-green-800 dark:text-green-200">
                  Parabéns! Você completou todas as refeições de hoje! 🎉
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Valores Nutricionais */}
        <Card className="mb-6 border-2">
          <CardHeader>
            <CardTitle>Valores Nutricionais do Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Calorias</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totals.calories}</p>
                <p className="text-xs text-gray-500">kcal</p>
              </div>
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Proteínas</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{totals.protein}</p>
                <p className="text-xs text-gray-500">g</p>
              </div>
              <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Carboidratos</p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{totals.carbs}</p>
                <p className="text-xs text-gray-500">g</p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Gorduras</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{totals.fat}</p>
                <p className="text-xs text-gray-500">g</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Checklist Items */}
        <div className="space-y-4">
          {checklist.items.map((item) => (
            <Card key={item.id} className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={item.completed}
                    onCheckedChange={() => handleToggleItem(item.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`font-semibold ${item.completed ? 'line-through text-gray-500' : ''}`}>
                        {item.label}
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePhotoUpload(item.id)}
                      >
                        <Camera className="w-4 h-4 mr-1" />
                        Foto
                      </Button>
                    </div>
                    {item.time && (
                      <p className="text-xs text-gray-500 mb-2">
                        Registrado às {new Date(item.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    )}
                    {(item.calories || item.protein || item.carbs || item.fat) && (
                      <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
                        {item.calories && <span>🔥 {item.calories} kcal</span>}
                        {item.protein && <span>🥩 {item.protein}g proteína</span>}
                        {item.carbs && <span>🍞 {item.carbs}g carbs</span>}
                        {item.fat && <span>🥑 {item.fat}g gordura</span>}
                      </div>
                    )}
                    {item.photo && (
                      <img 
                        src={item.photo} 
                        alt={item.label}
                        className="mt-2 w-full h-48 object-cover rounded-lg"
                      />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Meal Button */}
        <Dialog open={isAddingMeal} onOpenChange={setIsAddingMeal}>
          <DialogTrigger asChild>
            <Button className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Refeição Personalizada
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nova Refeição</DialogTitle>
              <DialogDescription>
                Adicione uma refeição personalizada ao seu checklist
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="meal-name">Nome da Refeição</Label>
                <Input
                  id="meal-name"
                  placeholder="Ex: Lanche pós-treino"
                  value={newMeal.label}
                  onChange={(e) => setNewMeal({ ...newMeal, label: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="calories">Calorias (kcal)</Label>
                  <Input
                    id="calories"
                    type="number"
                    placeholder="0"
                    value={newMeal.calories}
                    onChange={(e) => setNewMeal({ ...newMeal, calories: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="protein">Proteínas (g)</Label>
                  <Input
                    id="protein"
                    type="number"
                    placeholder="0"
                    value={newMeal.protein}
                    onChange={(e) => setNewMeal({ ...newMeal, protein: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="carbs">Carboidratos (g)</Label>
                  <Input
                    id="carbs"
                    type="number"
                    placeholder="0"
                    value={newMeal.carbs}
                    onChange={(e) => setNewMeal({ ...newMeal, carbs: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="fat">Gorduras (g)</Label>
                  <Input
                    id="fat"
                    type="number"
                    placeholder="0"
                    value={newMeal.fat}
                    onChange={(e) => setNewMeal({ ...newMeal, fat: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={handleAddMeal} className="w-full">
                <Utensils className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
