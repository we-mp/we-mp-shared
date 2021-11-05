import { usePersistFn } from 'cool-hooks';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { useMemo, useCallback } from 'react';
import useCurrentQuery from './useCurrentQuery';

interface IState {
  sort_by: string;
  order_by: 'desc' | 'asc';
}

const INITIAL_VALUE: IState = { sort_by: '', order_by: 'desc' };

export default () => {
  const [query, setQuery] = useSearchQuery<IState>(INITIAL_VALUE);

  const { getCurrentQuery } = useCurrentQuery();

  const getCurrentValue = usePersistFn(() => {
    const { sort_by: sortBy, order_by: orderBy } = getCurrentQuery();
    const result: IState = {
      sort_by: sortBy === undefined ? INITIAL_VALUE.sort_by : (sortBy as string),
      order_by: orderBy === undefined ? INITIAL_VALUE.order_by : (orderBy as IState['order_by']),
    };

    return result;
  });

  const state = useMemo<IState>(getCurrentValue, [getCurrentValue, query.sort_by, query.order_by]);

  const setState = useCallback(
    (newVal: Partial<IState> | ((val: IState) => Partial<IState>)) => {
      const result: Partial<IState> = typeof newVal === 'function' ? newVal(getCurrentValue()) : newVal;

      // 值为undefined时 => 去除显示
      setQuery({
        sort_by: typeof result.sort_by === 'undefined' ? undefined : result.sort_by,
        order_by: typeof result.order_by === 'undefined' ? undefined : result.order_by,
      });
    },
    [getCurrentValue, setQuery],
  );

  return [state, setState, getCurrentValue] as const;
};
