const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const matchesSearch = (value: string, search: string) =>
  normalize(value).includes(normalize(search.trim()));
