'use client';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { authFetch } from '@/lib/authFetch';

export function useAuthData(path) {
  const [data, setData] = useState(null);

  const reload = useCallback(async () => {
    try {
      setData(await authFetch(path));
    } catch (err) {
      toast.error(err.message);
      setData(undefined);
    }
  }, [path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, reload };
}