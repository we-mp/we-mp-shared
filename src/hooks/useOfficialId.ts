import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { useCallback, useMemo } from 'react';

export default ({ defaultValue = -1 }: { defaultValue?: number } = {}) => {
  const [query, setQuery] = useSearchQuery({
    id: defaultValue,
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
