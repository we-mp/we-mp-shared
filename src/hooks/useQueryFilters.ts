import { useSearchQuery } from 'cool-hooks';
import { useMemo, useRef, useCallback } from 'react';
import { IGetPushPlanListFilters } from '@/subtree/shared/src/services/Push';

type IState = IGetPushPlanListFilters[];
interface IQuery {
  filters: IState;
}

export type IUseQueryFiltersState = IState;

const INITIAL_STATE: IState = [];

export default () => {
  const [query, setQuery] = useSearchQuery<IQuery>({ filters: INITIAL_STATE });

  const state = useMemo<IState>(
    () => (typeof query.filters === 'object' ? query.filters : JSON.parse(query.filters || '[]')),
    [query.filters],
  );
  const stateRef = useRef<IState>(state);

  const setState = useCallback(
    (newVal: IState | undefined) => {
      // 值为undefined时 => 复原会默认值
      stateRef.current = newVal || [];

      // 值为undefined时 => 去除显示
      setQuery({
        filters: newVal && newVal.length ? JSON.stringify(newVal) : undefined,
      });
    },
    [setQuery],
  );

  return [state, setState, stateRef] as const;
};
