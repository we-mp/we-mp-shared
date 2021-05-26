import { useSearchQuery } from 'cool-hooks';
import { useMemo, useCallback } from 'react';
import getCurrentQuery from '../libs/getCurrentQuery';

interface IState {
  page: number;
  page_size: number;
}

const INITIAL_VALUE: IState = { page: 0, page_size: 10 };

const getCurrentValue = () => {
  const { page, page_size: pageSize } = getCurrentQuery();
  const result: IState = {
    page: page === undefined ? INITIAL_VALUE.page : Number(page),
    page_size: pageSize === undefined ? INITIAL_VALUE.page_size : Number(pageSize),
  };

  return result;
};

export default () => {
  const [query, setQuery] = useSearchQuery<IState>(INITIAL_VALUE);

  const state = useMemo<IState>(getCurrentValue, [query.page, query.page_size]);
  // const stateRef = useRef<Partial<IState>>(state);

  const setState = useCallback(
    (newVal: Partial<IState> | ((val: IState) => Partial<IState>)) => {
      // // 值为undefined时 => 复原会默认值
      // stateRef.current = {
      //   page: typeof newVal.page === 'number' ? newVal.page : INITIAL_VALUE.page,
      //   page_size: typeof newVal.page_size === 'number' ? newVal.page_size : INITIAL_VALUE.page_size,
      // };

      const result: Partial<IState> = typeof newVal === 'function' ? newVal(getCurrentValue()) : newVal;

      // 值为undefined时 => 去除显示
      setQuery({
        page: typeof result.page === 'undefined' ? undefined : String(result.page),
        page_size: typeof result.page_size === 'undefined' ? undefined : String(result.page_size),
      });
    },
    [setQuery],
  );

  return [state, setState, getCurrentValue] as const;
};
