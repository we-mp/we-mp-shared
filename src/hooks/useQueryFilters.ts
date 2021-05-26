import { useSearchQuery } from 'cool-hooks';
import { useMemo, useCallback } from 'react';

import { IGetPushPlanListFilters } from '@/subtree/shared/src/services/Push';

// Libs
import getCurrentQuery from '../libs/getCurrentQuery';

type IState = IGetPushPlanListFilters[];

export type IUseQueryFiltersState = IState;

const INITIAL_STATE: IState = [];

const getCurrentValue = () => {
  const { filters } = getCurrentQuery();
  const result: IState = typeof filters === 'string' ? (JSON.parse(filters) as IState) : INITIAL_STATE;

  return result;
};

export default () => {
  const [query, setQuery] = useSearchQuery<{
    filters: IState;
  }>({ filters: INITIAL_STATE });

  const state = useMemo<IState>(getCurrentValue, [query.filters]);
  // const stateRef = useRef<IState>(state);

  const setState = useCallback(
    (newVal: IState | undefined | ((val: IState) => IState | undefined)) => {
      // // 值为undefined时 => 复原会默认值
      // stateRef.current = newVal || [];

      let result: IState | undefined = typeof newVal === 'function' ? newVal(getCurrentValue()) : newVal;

      // CONDI: 如果没有筛选条件 => 去除
      if (!result || !result.length) {
        result = undefined;
      }

      // 值为undefined时 => 去除显示
      setQuery({
        filters: result === undefined ? undefined : JSON.stringify(result),
      });
    },
    [setQuery],
  );

  return [state, setState, getCurrentValue] as const;
};
