import { useState, useCallback } from 'react';
import api from '../services/api';

export function useApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (fn) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const get = useCallback((endpoint) => execute(() => api.get(endpoint)), [execute]);
  const post = useCallback((endpoint, body) => execute(() => api.post(endpoint, body)), [execute]);
  const put = useCallback((endpoint, body) => execute(() => api.put(endpoint, body)), [execute]);
  const del = useCallback((endpoint) => execute(() => api.delete(endpoint)), [execute]);

  const clearError = useCallback(() => setError(null), []);

  return { loading, error, get, post, put, del, clearError };
}
