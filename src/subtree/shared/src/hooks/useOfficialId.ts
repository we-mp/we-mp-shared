import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { useCallback, useMemo } from 'react';

export default () => {
  const [query, setQuery] = useSearchQuery({
    id: -1,
  });
  const officialId = useMemo(() => Number(query.id), [query.id]);
  const setOfficialId = useCallback(
    (id: number) => {
      setQuery({ id: String(id) });
    },
    [setQuery],
  );

  return [officialId, setOfficialId] as const;
};
