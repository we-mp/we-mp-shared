import cool from '@/subtree/shared/src/libs/cool';
import { event } from '@ice/stark-data';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

export default () => {
  const handleUnauthorized = usePersistFn(() => {
    cool.showLoginPopup();
  });

  useMount(() => {
    event.on('unauthorized', handleUnauthorized);
  });

  useUnmount(() => {
    event.off('unauthorized', handleUnauthorized);
  });
};
