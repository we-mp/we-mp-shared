import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import services from '@/services';
import { IOfficialAccountExtraItem } from '../models/OfficialAccount';

// Libs
import catchAndShowError from '../libs/catchAndShowError';
import getPrevOrNextDateText from '../libs/getPrevOrNextDateText';

interface IStoreState {
  list: IOfficialAccountExtraItem[];
}

interface IStoreDispatcher {
  initData: () => void;
  setList: (list: IOfficialAccountExtraItem[]) => void;
  setTime: (list: Array<{ id: number; time: number }>) => void;
}

const initialState: IStoreState = {
  list: [],
};

const initialDispatcher: IStoreDispatcher = {
  setList: () => {},
  setTime: () => {},
  initData: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo<IStoreDispatcher>(() => {
    function setList(list: IOfficialAccountExtraItem[]) {
      setState((draft) => {
        draft.list = list;
      });
    }

    async function initData() {
      try {
        const { data: res } = await services.officialAccount.getList();
        setList(res.list);
      } catch (err) {
        catchAndShowError(err);
      }
    }

    function setTime(timeList: Array<{ id: number; time: number }>) {
      setState((draft) => {
        draft.list = draft.list.map((item) => {
          const idx = timeList.map((timeItem) => timeItem.id).indexOf(item.id);

          if (idx < 0 || timeList[idx].time <= 0) {
            return {
              ...item,
              time: '',
            };
          }

          return {
            ...item,
            time: `${getPrevOrNextDateText(timeList[idx].time).text}更新`,
          };
        });
      });
    }

    return {
      setList,
      setTime,
      initData,
    };
  }, [setState]);

  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const OfficialAccountStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};

export default OfficialAccountStore;
