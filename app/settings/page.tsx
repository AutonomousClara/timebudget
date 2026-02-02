'use client';

import { useState } from 'react';
import { useSettings } from '@/hooks/useSettings';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { formatMinutes } from '@/lib/utils';
import { Plus, Trash2, Download, AlertTriangle } from 'lucide-react';

export default function SettingsPage() {
  const {
    settings,
    updateBudget,
    addCategory,
    updateCategory,
    deleteCategory,
    resetSettings,
    isLoaded: settingsLoaded,
  } = useSettings();
  const { entries, clearAllEntries, isLoaded: entriesLoaded } = useTimeEntries();

  const [budgetHours, setBudgetHours] = useState(Math.floor(settings.dailyBudget / 60));
  const [budgetMinutes, setBudgetMinutes] = useState(settings.dailyBudget % 60);

  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryEmoji, setNewCategoryEmoji] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#8b5cf6');

  const handleSaveBudget = () => {
    const totalMinutes = budgetHours * 60 + budgetMinutes;
    if (totalMinutes > 0) {
      updateBudget(totalMinutes);
    }
  };

  const handleAddCategory = () => {
    if (!newCategoryName || !newCategoryEmoji) return;

    addCategory({
      name: newCategoryName,
      emoji: newCategoryEmoji,
      color: newCategoryColor,
    });

    setNewCategoryName('');
    setNewCategoryEmoji('');
    setNewCategoryColor('#8b5cf6');
  };

  const handleDeleteCategory = (id: string) => {
    const hasEntries = entries.some((e) => e.category === id);
    if (hasEntries) {
      if (!confirm('Esta categoria tem registros. Deseja realmente deletá-la? Os registros serão mantidos mas a categoria ficará órfã.')) {
        return;
      }
    }
    deleteCategory(id);
  };

  const handleExportData = () => {
    const data = {
      settings,
      entries,
      exportDate: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timebudget-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (confirm('Deseja realmente limpar todos os dados? Esta ação não pode ser desfeita.')) {
      if (confirm('Tem certeza? Todos os seus registros serão perdidos.')) {
        clearAllEntries();
        resetSettings();
      }
    }
  };

  if (!settingsLoaded || !entriesLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-400">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Configurações</h1>

      {/* Budget Diário */}
      <Card title="Budget Diário">
        <p className="text-gray-400 mb-4">
          Defina quantas horas você tem disponível por dia.
        </p>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <Input
              label="Horas"
              type="number"
              min="0"
              max="24"
              value={budgetHours}
              onChange={(e) => setBudgetHours(parseInt(e.target.value) || 0)}
            />
          </div>
          <div className="flex-1">
            <Input
              label="Minutos"
              type="number"
              min="0"
              max="59"
              value={budgetMinutes}
              onChange={(e) => setBudgetMinutes(parseInt(e.target.value) || 0)}
            />
          </div>
          <Button onClick={handleSaveBudget}>Salvar</Button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Budget atual: {formatMinutes(settings.dailyBudget)}
        </p>
      </Card>

      {/* Gerenciar Categorias */}
      <Card title="Gerenciar Categorias">
        <div className="space-y-4 mb-6">
          {settings.categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <p className="font-medium">{cat.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-xs text-gray-400">{cat.color}</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteCategory(cat.id)}
                disabled={settings.categories.length <= 1}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-4">
          <p className="font-medium mb-3">Adicionar Nova Categoria</p>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Emoji"
                value={newCategoryEmoji}
                onChange={(e) => setNewCategoryEmoji(e.target.value)}
                placeholder="🎯"
                maxLength={2}
              />
              <Input
                label="Nome"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Nova Categoria"
              />
            </div>
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cor
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={newCategoryColor}
                    onChange={(e) => setNewCategoryColor(e.target.value)}
                    className="h-10 w-20 bg-gray-700 border border-gray-600 rounded-lg cursor-pointer"
                  />
                  <Input
                    value={newCategoryColor}
                    onChange={(e) => setNewCategoryColor(e.target.value)}
                    placeholder="#8b5cf6"
                    className="flex-1"
                  />
                </div>
              </div>
              <Button
                onClick={handleAddCategory}
                disabled={!newCategoryName || !newCategoryEmoji}
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Dados e Exportação */}
      <Card title="Dados e Privacidade">
        <div className="space-y-4">
          <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4">
            <p className="text-sm text-blue-300">
              Todos os seus dados estão armazenados localmente no seu navegador.
              Nenhuma informação é enviada para servidores externos.
            </p>
          </div>

          <div>
            <Button variant="secondary" onClick={handleExportData} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Exportar Dados (JSON)
            </Button>
            <p className="text-xs text-gray-500 mt-2">
              Você tem {entries.length} registros salvos.
            </p>
          </div>
        </div>
      </Card>

      {/* Zona de Perigo */}
      <Card title="Zona de Perigo">
        <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-4">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-300 mb-1">Limpar Todos os Dados</p>
              <p className="text-sm text-gray-400">
                Esta ação irá deletar permanentemente todos os seus registros e
                configurações. Esta ação não pode ser desfeita.
              </p>
            </div>
          </div>
          <Button variant="danger" onClick={handleClearData} className="w-full">
            Limpar Todos os Dados
          </Button>
        </div>
      </Card>

      {/* Sobre */}
      <Card title="Sobre">
        <div className="text-center space-y-2">
          <p className="text-4xl">⏰</p>
          <p className="font-bold text-xl">TimeBudget</p>
          <p className="text-gray-400 text-sm">
            Gerencie seu tempo como você gerencia seu dinheiro
          </p>
          <p className="text-gray-500 text-xs pt-4">
            Criado por Clara · {new Date().getFullYear()}
          </p>
        </div>
      </Card>
    </div>
  );
}
