const counters: Record<string, number> = {};

/** معرّفات متسلسلة مقروءة مثل TKT-1042 */
export function nextId(prefix: string): string {
  counters[prefix] = (counters[prefix] ?? 1000) + 1;
  return `${prefix}-${counters[prefix]}`;
}
