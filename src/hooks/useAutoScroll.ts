import { useEffect, useRef } from 'react';

export function useAutoScroll(
  scrollRef: React.RefObject<HTMLDivElement | null>,
  dependencies: any[] = []
) {
  const isUserScrolling = useRef(false);
  const lastScrollTop = useRef(0);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = element;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
      
      // Check if user is scrolling up
      if (scrollTop < lastScrollTop.current && !isAtBottom) {
        isUserScrolling.current = true;
      } else if (isAtBottom) {
        isUserScrolling.current = false;
      }
      
      lastScrollTop.current = scrollTop;
    };

    element.addEventListener('scroll', handleScroll);
    return () => element.removeEventListener('scroll', handleScroll);
  }, [scrollRef]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element || isUserScrolling.current) return;

    // Scroll to bottom
    element.scrollTop = element.scrollHeight;
  }, dependencies);
}