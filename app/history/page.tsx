'use client';

import { useState } from 'react';
import { format, subDays, startOfDay, eachDayOfInterval } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useTimeEntries } from '@/hooks/useTimeEntries';
import { useSettings } from '@/hooks/useSettings';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatMinutes } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function HistoryPage() {
  const { getEntriesByDate, isLoaded: entriesLoaded } = useTimeEntries();
  const { settings, isLoaded: settingsLoaded } = useSettings();

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  const dayEntries = getEntriesByDate(selectedDate);
  const totalSpent = dayEntries.reduce((sum, entry) => sum + entry.duration, 0);

  // Dados para gráfico semanal
  const weekDays = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date(),
  });

  const weekData = weekDays.map((day) => {
    const entries = getEntriesByDate(day);
    const categoryData: Record<string, number> = {};

    settings.categories.forEach((cat) => {
      const catTotal = entries
        .filter((e) => e.category === cat.id)
        .reduce((sum, e) => sum + e.duration, 0);
      if (catTotal > 0) {
        categoryData[cat.name] = catTotal;
      }
    });

    return {
      date: format(day, 'dd/MM'),
      fullDate: format(day, 'EEEE, dd/MM', { locale: ptBR }),
      total: entries.reduce((sum, e) => sum + e.duration, 0),
      ...categoryData,
    };
  });

  const goToPreviousDay = () => {
    setSelectedDate(subDays(selectedDate, 1));
  };

  const goToNextDay = () => {
    if (selectedDate < new Date()) {
      setSelectedDate(subDays(selectedDate, -1));
    }
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  if (!entriesLoaded || !settingsLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-400">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Histórico</h1>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'day' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('day')}
          >
            Dia
          </Button>
          <Button
            variant={viewMode === 'week' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('week')}
          >
            Semana
          </Button>
        </div>
      </div>

      {viewMode === 'day' ? (
        <>
          {/* Navegação de Data */}
          <Card>
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={goToPreviousDay}>
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="text-center">
                <h2 className="text-2xl font-bold">
                  {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {formatMinutes(totalSpent)} de {formatMinutes(settings.dailyBudget)} gastos
                </p>
              </div>

              <Button
                variant="ghost"
                onClick={goToNextDay}
                disabled={startOfDay(selectedDate) >= startOfDay(new Date())}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {startOfDay(selectedDate) < startOfDay(new Date()) && (
              <div className="text-center mt-4">
                <Button size="sm" variant="secondary" onClick={goToToday}>
                  Ir para Hoje
                </Button>
              </div>
            )}
          </Card>

          {/* Extrato do Dia */}
          <Card title="Registros">
            {dayEntries.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                Nenhum registro neste dia.
              </p>
            ) : (
              <div className="space-y-2">
                {dayEntries
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .map((entry) => {
                    const category = settings.categories.find((c) => c.id === entry.category);
                    return (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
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
                      </div>
                    );
                  })}
              </div>
            )}
          </Card>

          {/* Resumo por Categoria */}
          {dayEntries.length > 0 && (
            <Card title="Resumo por Categoria">
              <div className="space-y-2">
                {settings.categories
                  .map((cat) => {
                    const catTotal = dayEntries
                      .filter((e) => e.category === cat.id)
                      .reduce((sum, e) => sum + e.duration, 0);
                    return { ...cat, total: catTotal };
                  })
                  .filter((cat) => cat.total > 0)
                  .sort((a, b) => b.total - a.total)
                  .map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{cat.emoji}</span>
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{formatMinutes(cat.total)}</p>
                        <p className="text-xs text-gray-400">
                          {((cat.total / totalSpent) * 100).toFixed(0)}%
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>
          )}
        </>
      ) : (
        /* Visão Semanal */
        <Card title="Últimos 7 Dias">
          {weekData.every((d) => d.total === 0) ? (
            <p className="text-gray-400 text-center py-8">
              Nenhum registro na última semana.
            </p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weekData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="date" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" tickFormatter={(value) => `${value}min`} />
                  <Tooltip
                    formatter={(value: number) => formatMinutes(value)}
                    labelFormatter={(label) => {
                      const day = weekData.find((d) => d.date === label);
                      return day?.fullDate || label;
                    }}
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  {settings.categories.map((cat) => (
                    <Line
                      key={cat.id}
                      type="monotone"
                      dataKey={cat.name}
                      stroke={cat.color}
                      strokeWidth={2}
                      dot={{ fill: cat.color }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {weekData.map((day) => (
                  <div key={day.date} className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <p className="text-sm text-gray-400 mb-1">{day.date}</p>
                    <p className="font-bold text-lg">{formatMinutes(day.total)}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
}
