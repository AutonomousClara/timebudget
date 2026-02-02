'use client';

import { useState, useEffect } from 'react';
import { format, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import { useSettings } from '@/hooks/useSettings';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { formatMinutes, parseTimeInput } from '@/lib/utils';
import { Plus, Trash2, Play, Square } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function AppPage() {
  const { entries, addEntry, deleteEntry, getEntriesByDate, isLoaded: entriesLoaded } = useTimeEntries();
  const { settings, isLoaded: settingsLoaded } = useSettings();

  const [today] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('');
  const [duration, setDuration] = useState('');
  const [note, setNote] = useState('');

  // Timer state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerStart, setTimerStart] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const todayEntries = getEntriesByDate(today);
  const totalSpent = todayEntries.reduce((sum, entry) => sum + entry.duration, 0);
  const remaining = settings.dailyBudget - totalSpent;

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerStart) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - timerStart) / 1000 / 60));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerStart]);

  const handleAddEntry = () => {
    if (!selectedCategory || !duration) return;

    const minutes = parseTimeInput(duration);
    if (minutes <= 0) return;

    addEntry({
      category: selectedCategory,
      duration: minutes,
      timestamp: new Date().toISOString(),
      note: note || undefined,
    });

    setDuration('');
    setNote('');
  };

  const handleStartTimer = () => {
    if (!selectedCategory) return;
    setIsTimerRunning(true);
    setTimerStart(Date.now());
    setElapsedTime(0);
  };

  const handleStopTimer = () => {
    if (elapsedTime > 0 && selectedCategory) {
      addEntry({
        category: selectedCategory,
        duration: elapsedTime,
        timestamp: new Date().toISOString(),
        note: note || undefined,
      });
    }
    setIsTimerRunning(false);
    setTimerStart(null);
    setElapsedTime(0);
    setNote('');
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('Deseja realmente deletar este registro?')) {
      deleteEntry(id);
    }
  };

  // Preparar dados para o gráfico
  const chartData = settings.categories
    .map((cat) => {
      const categoryTotal = todayEntries
        .filter((entry) => entry.category === cat.id)
        .reduce((sum, entry) => sum + entry.duration, 0);
      return {
        name: cat.name,
        value: categoryTotal,
        color: cat.color,
        emoji: cat.emoji,
      };
    })
    .filter((item) => item.value > 0);

  if (!entriesLoaded || !settingsLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-400">Carregando...</p>
      </div>
    );
  }

  const selectedCategoryData = settings.categories.find((c) => c.id === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header com Saldo */}
      <Card className="bg-gradient-primary text-white border-none">
        <div className="text-center">
          <p className="text-sm opacity-90 mb-2">
            {format(today, "EEEE, d 'de' MMMM", { locale: ptBR })}
          </p>
          <h1 className="text-5xl font-bold mb-2">
            {formatMinutes(Math.max(0, remaining))}
          </h1>
          <p className="text-sm opacity-90">
            restantes de {formatMinutes(settings.dailyBudget)}
          </p>
          <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (totalSpent / settings.dailyBudget) * 100)}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Seção: Registrar Gasto */}
      <Card title="Registrar Tempo">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Categoria
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Selecione uma categoria</option>
              {settings.categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {!isTimerRunning ? (
            <>
              <Input
                label="Duração (ex: 2h, 30min, 1h 30min)"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="1h 30min"
              />

              <Input
                label="Nota (opcional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="O que você fez?"
              />

              <div className="flex gap-2">
                <Button
                  onClick={handleAddEntry}
                  disabled={!selectedCategory || !duration}
                  className="flex-1"
                >
                  <Plus className="w-4 h-4 mr-2 inline" />
                  Registrar
                </Button>
                <Button
                  onClick={handleStartTimer}
                  disabled={!selectedCategory}
                  variant="secondary"
                  className="flex-1"
                >
                  <Play className="w-4 h-4 mr-2 inline" />
                  Iniciar Timer
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center p-6 bg-gray-700/50 rounded-lg">
              <div className="text-4xl font-bold mb-2">
                {formatMinutes(elapsedTime)}
              </div>
              <p className="text-gray-400 mb-4">
                {selectedCategoryData?.emoji} {selectedCategoryData?.name}
              </p>
              <Button onClick={handleStopTimer} variant="danger">
                <Square className="w-4 h-4 mr-2 inline" />
                Parar e Registrar
              </Button>
            </div>
          )}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Seção: Extrato do Dia */}
        <Card title="Extrato do Dia">
          {todayEntries.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Nenhum registro hoje. Comece a registrar!
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {todayEntries
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((entry) => {
                  const category = settings.categories.find((c) => c.id === entry.category);
                  return (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-all"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-2xl">{category?.emoji}</span>
                        <div>
                          <p className="font-medium">{category?.name}</p>
                          <p className="text-sm text-gray-400">
                            {format(new Date(entry.timestamp), 'HH:mm')} · {formatMinutes(entry.duration)}
                          </p>
                          {entry.note && (
                            <p className="text-xs text-gray-500 mt-1">{entry.note}</p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="text-gray-400 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
            </div>
          )}
        </Card>

        {/* Seção: Resumo */}
        <Card title="Resumo do Dia">
          {chartData.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Sem dados para exibir ainda.
            </p>
          ) : (
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.emoji} ${formatMinutes(entry.value)}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => formatMinutes(value)}
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-2">
                {chartData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>
                        {item.emoji} {item.name}
                      </span>
                    </div>
                    <span className="font-semibold">{formatMinutes(item.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
