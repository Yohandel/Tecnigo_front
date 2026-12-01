export const money = (value: number | string) =>
  `RD$ ${Number(value || 0).toLocaleString("es-DO")}`
