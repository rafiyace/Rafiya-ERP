export const money = (value) => `৳${Number(value || 0).toLocaleString('en-US')}`;
export const todayISO = () => new Date().toISOString().slice(0, 10);
export const sumBy = (rows, key) => rows.reduce((acc, row) => acc + Number(row[key] || 0), 0);
