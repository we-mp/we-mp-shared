import { usePersistFn, useUnmount } from 'cool-hooks';
import { useState, useRef } from 'react';

export default () => {
  const [showController, setShowController] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const listWrapperRef = useRef<HTMLDivElement>(null);

  const handleShowController = usePersistFn(() => {
    setShowController((listRef.current?.clientWidth ?? 0) > (listWrapperRef.current?.clientWidth ?? 0));
  });

  useUnmount(() => {
    // @ts-ignore ref.Current
    listRef.current = null;
    // @ts-ignore ref.Current
    listWrapperRef.current = null;
  });

  return {
    listRef,
    listWrapperRef,
    showController,
    handleShowController,
  };
};
