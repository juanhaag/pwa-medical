"use client";

import { useState, useEffect, useCallback } from "react";

const CACHE_KEY = "healthsync_offline_data";

export function useOfflineSync<T>(key: string, fetcher: () => T) {
  const [data, setData] = useState<T | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const loadData = useCallback(() => {
    if (isOnline) {
      const freshData = fetcher();
      setData(freshData);
      try {
        const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
        cache[key] = freshData;
        localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
      } catch {}
    } else {
      try {
        const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
        if (cache[key]) setData(cache[key]);
      } catch {}
    }
  }, [key, fetcher, isOnline]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return { data, isOnline, refresh: loadData };
}
