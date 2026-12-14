import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

interface ScrollPosition {
  x: number;
  y: number;
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentLocationKeyRef = useRef<string | null>(null);
  const scrollPositionsRef = useRef(new Map<string, ScrollPosition>());

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const currentLocationKey = currentLocationKeyRef.current;
    if (currentLocationKey) {
      scrollPositionsRef.current.set(currentLocationKey, {
        x: window.scrollX,
        y: window.scrollY,
      });
    }

    const savedPosition = navigationType === 'POP'
      ? scrollPositionsRef.current.get(location.key)
      : undefined;

    window.scrollTo({
      left: savedPosition?.x ?? 0,
      top: savedPosition?.y ?? 0,
      behavior: 'instant',
    });
    currentLocationKeyRef.current = location.key;
  }, [location.key, navigationType]);

  return null;
}
