import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }, [key, storedValue]);

  // Listen for storage changes from other tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error('Error parsing storage change:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}

export function useIsRegistered() {
  const [isRegistered, setIsRegistered] = useLocalStorage<boolean>('aanchal_is_registered', false);
  return { isRegistered, setIsRegistered };
}

export function useUserData() {
  return useLocalStorage('aanchal_user_data', null);
}

export function useKickCount() {
  const [count, setCount] = useLocalStorage<number>('aanchal_kick_count', 0);
  const [timestamp, setTimestamp] = useLocalStorage<string | null>('aanchal_kick_timestamp', null);
  
  const reset = useCallback(() => {
    setCount(0);
    setTimestamp(null);
  }, [setCount, setTimestamp]);
  
  const increment = useCallback(() => {
    setCount(prev => {
      const newCount = prev + 1;
      if (newCount === 1) {
        setTimestamp(new Date().toISOString());
      }
      return newCount;
    });
  }, [setCount, setTimestamp]);
  
  return { count, timestamp, increment, reset };
}

export function useScreenTransition() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);
  
  return isVisible;
}

export function useModalAnimation(isOpen: boolean) {
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      requestAnimationFrame(() => {
        setIsAnimating(true);
      });
    } else {
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);
  
  return { isRendered, isAnimating };
}
