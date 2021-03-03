import { useImmerState, useMount } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import services from '@/services';
import { IOfficeAccountList } from '../models/OfficialAccount';

interface IStoreState {
  list: IOfficeAccountList['list'];
}

interface IStoreDispatcher {
  setList: (list: IOfficeAccountList['list']) => void;
}

const initialState: IStoreState = {
  list: [],
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>({
  setList: () => {},
});

const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo<IStoreDispatcher>(() => {
    function setList(list) {
      setState((draft) => {
        draft.list = list;
      });
    }

    return {
      setList,
    };
  }, [setState]);

  useMount(() => {
    const initData = async () => {
      const res = await services.officialAccount.getList();
      dispatcher.setList(res.list);
    };

    initData();
  });

  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const officialAccountStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};

export default officialAccountStore;
