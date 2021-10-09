import { usePersistFn, useSearchQuery } from 'cool-hooks';
import { useMemo, useCallback } from 'react';

// Libs

import { parse } from 'query-string';
import { useHistory } from 'ice';

const parseConfig = {
  skipNull: true,
  skipEmptyString: true,
  parseNumbers: false,
  parseBooleans: false,
};

function useQueryFilters<IState extends any[]>(initialData: IState) {
  const history = useHistory();
  const [query, setQuery] = useSearchQuery({ filters: initialData });

  const getCurrentQuery = usePersistFn(() => {
    return parse(history.location.search, parseConfig);
  });

  const getCurrentValue = usePersistFn(() => {
    const { filters } = getCurrentQuery();
    const result: IState = typeof filters === 'string' ? (JSON.parse(filters) as IState) : initialData;

    return result;
  });

  const state = useMemo<IState>(getCurrentValue, [query.filters, getCurrentValue]);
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
    [getCurrentValue, setQuery],
  );

  return [state, setState, getCurrentValue] as const;
}

export default useQueryFilters;
