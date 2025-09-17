import { useEffect, useState } from 'react';

const useBookmark = (namespace: string, key: string) => {
  const storageKey = `bookmark-${namespace}-${key}`;
  const [isBookmarked, setIsBookmarked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(storageKey) === '1';
  });

  useEffect(() => {
    if (isBookmarked) localStorage.setItem(storageKey, '1');
    else localStorage.removeItem(storageKey);
  }, [isBookmarked, storageKey]);

  return {
    isBookmarked,
    toggle: () => setIsBookmarked(b => !b)
  };
};

export default useBookmark;
