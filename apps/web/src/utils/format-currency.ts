export function formatCurrency(
  amount: number,
  locale: string = 'pt-BR',
  currency: string = 'BRL',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function formatCurrencyUSD(amount: number): string {
  return formatCurrency(amount, 'en-US', 'USD');
}

export function formatCurrencyBRL(amount: number): string {
  return formatCurrency(amount, 'pt-BR', 'BRL');
}
