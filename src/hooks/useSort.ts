import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { useCallback, useMemo, useRef } from 'react';

interface ISort {
  [key: string]: 'asc' | 'desc';
}

const useSort = () => {
  const [query, setQuery] = useSearchQuery<{
    sort: string;
  }>({
    sort: '{}',
  });

  const sort = useMemo(() => (query.sort ? JSON.parse(query.sort) : {}), [query.sort]);
  const sortRef = useRef<ISort>(sort);

  const setSort = useCallback(
    (newSort: ISort | undefined) => {
      sortRef.current = newSort || {};
      setQuery({ sort: JSON.stringify(newSort) });
    },
    [setQuery],
  );

  return [sort, setSort, sortRef] as const;
};

export default useSort;
