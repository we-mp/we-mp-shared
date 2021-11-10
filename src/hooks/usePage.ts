import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { useMemo, useCallback } from 'react';

export default () => {
  const [query, setQuery] = useSearchQuery<{
    page: string;
  }>({
    page: '1',
  });

  const page = useMemo(() => Number(query.page), [query.page]);

  const setPage = useCallback(
    (newPage: number) => {
      setQuery({ page: String(newPage) });
    },
    [setQuery],
  );

  return [page, setPage] as const;
};
