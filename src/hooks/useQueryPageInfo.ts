import { useSearchQuery } from 'cool-hooks';
import { useMemo, useRef, useCallback } from 'react';

interface IQueryPageInfo {
  page: number;
  page_size: number;
}

const INITIAL_VALUE = { page: 0, page_size: 10 };

export default () => {
  const [query, setQuery] = useSearchQuery<Partial<IQueryPageInfo>>(INITIAL_VALUE);

  const state = useMemo<Partial<IQueryPageInfo>>(
    () => ({ page: Number(query.page), page_size: Number(query.page_size) }),
    [query.page, query.page_size],
  );
  const stateRef = useRef<Partial<IQueryPageInfo>>(state);

  const setState = useCallback(
    (newVal: Partial<IQueryPageInfo>) => {
      // 值为undefined时 => 复原会默认值
      stateRef.current = {
        page: typeof newVal.page === 'number' ? newVal.page : INITIAL_VALUE.page,
        page_size: typeof newVal.page_size === 'number' ? newVal.page_size : INITIAL_VALUE.page_size,
      };

      // 值为undefined时 => 去除显示
      setQuery({
        page: typeof newVal.page === 'number' ? String(newVal.page) : undefined,
        page_size: typeof newVal.page_size === 'number' ? String(newVal.page_size) : undefined,
      });
    },
    [setQuery],
  );

  return [state, setState, stateRef] as const;
};
