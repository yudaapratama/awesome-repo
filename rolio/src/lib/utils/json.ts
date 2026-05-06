/**
 * Safe JSON parse — returns default value on failure instead of crashing.
 * Eliminates try/catch duplication throughout the codebase.
 */
export function safeJsonParse<T>(value: string, fallback: T): T {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T) : fallback;
  } catch {
    return fallback;
  }
}
