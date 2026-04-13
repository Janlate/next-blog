export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-zA-Z0-9\u0E00-\u0E7F]+/g, '-').replace(/^-|-$/g, '');
}
