import { useRef, useState } from 'react';
import { usePersistFn, useUnmount } from 'cool-hooks';

export default () => {
  const listScrollRef = useRef<HTMLDivElement>(null);
  const [isReachLeft, setIsReachLeft] = useState(true);
  const [isReachRight, setIsReachRight] = useState(false);

  const handleScroll = usePersistFn((e: React.UIEvent<HTMLElement>) => {
    const { clientWidth, scrollLeft, scrollWidth } = e.currentTarget;

    setIsReachRight(clientWidth + scrollLeft >= scrollWidth);
    setIsReachLeft(scrollLeft === 0);
  });

  const handleScrollSome = usePersistFn((clickX: number) => {
    if (!listScrollRef.current) return;
    const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;
    let left = 0;

    if (clickX < clientWidth / 2) {
      const diffValue = scrollLeft - (clientWidth / 2 - clickX);
      left = diffValue < 0 ? 0 : diffValue;
    } else {
      const diffValue = scrollLeft + clickX - clientWidth / 2;
      left = diffValue >= scrollWidth ? scrollWidth - clientWidth : diffValue;
    }

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollNext = usePersistFn(() => {
    if (!listScrollRef.current) return;
    const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;

    const diffValue = scrollWidth - clientWidth;
    const left = scrollLeft + (diffValue >= 100 ? 100 : diffValue);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollBack = usePersistFn(() => {
    if (!listScrollRef.current) return;

    const { scrollLeft } = listScrollRef.current;
    const left = scrollLeft - (scrollLeft >= 100 ? 100 : scrollLeft);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  useUnmount(() => {
    // @ts-ignore ref.Current
    listScrollRef.current = null;
  });

  return {
    handleScrollNext,
    handleScrollBack,
    listScrollRef,
    isReachLeft,
    isReachRight,
    handleScrollSome,
    handleScroll,
  };
};
