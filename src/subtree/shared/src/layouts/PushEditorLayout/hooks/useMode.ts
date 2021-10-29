import { useHistory } from 'ice';
import { useMemo } from 'react';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';

export default () => {
  const history = useHistory();
  const [query] = useSearchQuery({
    mode: 'preview',
  });
  const mode = useMemo(() => {
    return history.location.pathname === '/plan/create' ? 'create' : query.mode!;
  }, [query.mode, history.location.pathname]);

  return mode;
};
