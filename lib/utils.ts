export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) {
    return `${mins}min`;
  }
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}min`;
}

export function parseTimeInput(input: string): number {
  // Aceita formatos: "2h", "30min", "2h 30min", "2.5h", "150"
  const hourMatch = input.match(/(\d+\.?\d*)h/);
  const minMatch = input.match(/(\d+)min/);
  const numberOnly = input.match(/^(\d+)$/);

  let totalMinutes = 0;

  if (hourMatch) {
    totalMinutes += parseFloat(hourMatch[1]) * 60;
  }
  if (minMatch) {
    totalMinutes += parseInt(minMatch[1]);
  }
  if (numberOnly && !hourMatch && !minMatch) {
    totalMinutes = parseInt(numberOnly[1]);
  }

  return Math.round(totalMinutes);
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
