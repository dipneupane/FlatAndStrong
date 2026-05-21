export function formatSellerLocation(name: string, city: string, state: string): string {
  return `${name} (${city}, ${state})`;
}

export function formatRate(value: number): string {
  return Number(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}
