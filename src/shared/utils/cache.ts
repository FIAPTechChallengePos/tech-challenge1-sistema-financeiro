/**
 * Cache em memória com tempo de vida e estratégia stale-while-revalidate.
 * Melhora a experiência ao evitar requisições redundantes e exibir dados imediatamente quando estiverem em cache.
 */

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export interface CacheOptions {
  /** Tempo até o dado ser considerado "stale" (revalidar em background) */
  maxAge?: number;
  /** Tempo até o dado expirar (não usar mais do cache) */
  maxStale?: number;
}

const DEFAULT_MAX_AGE = 2 * 60 * 1000; // 2 min
const DEFAULT_MAX_STALE = 10 * 60 * 1000; // 10 min

export function createMemoryCache<T>(options: CacheOptions = {}) {
  const maxAge = options.maxAge ?? DEFAULT_MAX_AGE;
  const maxStale = options.maxStale ?? DEFAULT_MAX_STALE;
  let entry: CacheEntry<T> | null = null;

  return {
    get(): T | null {
      if (!entry) return null;
      const now = Date.now();
      const age = now - entry.timestamp;
      if (age > maxStale) {
        entry = null;
        return null;
      }
      return entry.data;
    },

    /** true se o dado existe e ainda está dentro de maxAge (não precisa revalidar) */
    isFresh(): boolean {
      if (!entry) return false;
      return Date.now() - entry.timestamp <= maxAge;
    },

    /** true se existe no cache (pode estar stale) */
    has(): boolean {
      return entry !== null && Date.now() - entry.timestamp <= maxStale;
    },

    set(data: T): void {
      entry = { data, timestamp: Date.now() };
    },

    invalidate(): void {
      entry = null;
    },
  };
}
