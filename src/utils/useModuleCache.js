// hooks/useModuleCache.js
import { useRef, useEffect } from "react";

export function useModuleCache() {
  const cacheRef = useRef(new Map());
  const loadingRef = useRef(new Set());

  const loadModule = async (moduleId) => {
    // Prevent duplicate loading
    if (loadingRef.current.has(moduleId)) {
      return await waitForModule(moduleId);
    }

    if (cacheRef.current.has(moduleId)) {
      return cacheRef.current.get(moduleId);
    }

    loadingRef.current.add(moduleId);
    try {
      const module = await loadModule(moduleId);
      cacheRef.current.set(moduleId, module);
      return module;
    } finally {
      loadingRef.current.delete(moduleId);
    }
  };

  return { loadModule };
}
