import { useDebounceFn } from 'cool-hooks';
import { useEffect, useState } from 'react';

export default () => {
  const [device, setDevice] = useState<'phone' | 'desktop' | 'tablet'>(() =>
    screen.width <= 640 ? 'phone' : 'desktop',
  );

  const { run: onResize } = useDebounceFn(
    () => {
      setDevice(screen.width <= 640 ? 'phone' : 'desktop');
    },
    {
      wait: 500,
      leading: true,
    },
  );

  useEffect(() => {
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [onResize]);

  useEffect(() => {
    onResize();
  }, [onResize]);

  return {
    device,
  };
};
