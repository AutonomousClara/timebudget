import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TimeBudget - Gerencie seu tempo como dinheiro',
    short_name: 'TimeBudget',
    description: 'App gratuito para controlar seu tempo. Defina um orçamento diário, registre onde gasta suas horas e visualize padrões.',
    start_url: '/app',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#a855f7',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
