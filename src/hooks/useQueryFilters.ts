import { usePersistFn, useSearchQuery } from 'cool-hooks';
import { useMemo, useRef, useCallback, useEffect } from 'react';
import { IGetPushPlanListFilters } from '@/subtree/shared/src/services/Push';
import getCurrentQuery from '../libs/getCurrentQuery';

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
  // const stateRef = useRef<IState>(state);

  const setState = useCallback(
    (newVal: IState | undefined) => {
      // // 值为undefined时 => 复原会默认值
      // stateRef.current = newVal || [];

      // 值为undefined时 => 去除显示
      setQuery({
        filters: newVal && newVal.length ? JSON.stringify(newVal) : undefined,
      });
    },
    [setQuery],
  );

  const getCurrentValue = usePersistFn(() => {
    const currentQuery = getCurrentQuery();
    const currentState = JSON.parse((currentQuery.filters as string) || '[]') as IState;

    const result: IState = {
      ...state,
      ...currentState,
    };

    return result;
  });

  return [state, setState, getCurrentValue] as const;
};
