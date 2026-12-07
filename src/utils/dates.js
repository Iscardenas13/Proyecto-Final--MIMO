// Utilidades de fechas. Las fechas se guardan como texto "AAAA-MM-DD" en hora local.
export const MONTH_NAMES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const MONTH_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const pad = (n) => String(n).padStart(2, '0');

export const dateKey = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const todayKey = () => dateKey(new Date());

export const addDays = (date, amount) => {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  result.setDate(result.getDate() + amount);
  return result;
};

// Lunes de la semana de la fecha dada.
export const startOfWeek = (date) => {
  const day = (date.getDay() + 6) % 7;
  return addDays(date, -day);
};

export const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
