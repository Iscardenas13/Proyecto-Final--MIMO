import { MOODS } from '../constants/moods';
import { MONTH_NAMES, MONTH_SHORT, addDays, dateKey, daysInMonth, startOfWeek } from './dates';

const DAY_LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

const dayPercent = (entry) => (entry && entry.total > 0 ? entry.completed / entry.total : 0);

// Suma hábitos completados y totales de una lista de fechas (AAAA-MM-DD).
const sumDays = (history, keys) =>
  keys.reduce(
    (acc, key) => {
      const entry = history[key];
      if (entry) {
        acc.completed += entry.completed;
        acc.total += entry.total;
      }
      return acc;
    },
    { completed: 0, total: 0 }
  );

// Devuelve los datos de la gráfica y el resumen para la semana (lunes a domingo) o el mes indicado.
// `offset` 0 es el periodo actual, -1 el anterior, etc.
export function getPeriodStats({ period, offset, history, checkIns }) {
  const now = new Date();
  let bars = [];
  let keys = [];
  let label = '';

  if (period === 'Semanal') {
    const start = addDays(startOfWeek(now), offset * 7);
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    keys = days.map((d) => dateKey(d));
    bars = days.map((d, i) => ({ label: DAY_LETTERS[i], percent: dayPercent(history[dateKey(d)]) }));
    const first = days[0];
    const last = days[6];
    label =
      first.getMonth() === last.getMonth()
        ? `${first.getDate()} - ${last.getDate()} ${MONTH_SHORT[last.getMonth()]}`
        : `${first.getDate()} ${MONTH_SHORT[first.getMonth()]} - ${last.getDate()} ${MONTH_SHORT[last.getMonth()]}`;
  } else {
    const monthDate = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const total = daysInMonth(year, month);
    const weeks = Math.ceil(total / 7);
    for (let w = 0; w < weeks; w++) {
      const weekKeys = [];
      for (let d = w * 7 + 1; d <= Math.min((w + 1) * 7, total); d++) {
        weekKeys.push(dateKey(new Date(year, month, d)));
      }
      keys.push(...weekKeys);
      const sums = sumDays(history, weekKeys);
      bars.push({ label: `S${w + 1}`, percent: sums.total > 0 ? sums.completed / sums.total : 0 });
    }
    label = `${MONTH_NAMES[month]} ${year}`;
  }

  const totals = sumDays(history, keys);
  const percent = totals.total > 0 ? Math.round((totals.completed / totals.total) * 100) : 0;

  const moodCounts = MOODS.map((emoji, index) => ({
    emoji,
    count: checkIns.filter((c) => keys.includes(c.dateKey) && c.mood === index).length,
  }));

  return { bars, label, percent, completed: totals.completed, total: totals.total, moodCounts };
}

// Días seguidos en que el usuario completó todos sus hábitos (o usó su día libre).
export function getCurrentStreak(history, freeDays) {
  const isSuccess = (key) => {
    const entry = history[key];
    return (entry && entry.total > 0 && entry.completed === entry.total) || freeDays.includes(key);
  };
  let cursor = new Date();
  if (!isSuccess(dateKey(cursor))) cursor = addDays(cursor, -1);
  let streak = 0;
  while (isSuccess(dateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}
