import services from '@/services';
import { IOfficialAccountExtraItem } from '../models/OfficialAccount';
import { useImmerState, useMount } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import getPrevOrNextDateText from '../libs/getPrevOrNextDateText';
import { Message } from '@cool/cool-ui';

interface IStoreState {
  list: IOfficialAccountExtraItem[];
}

interface IStoreDispatcher {
  setList: (list: IOfficialAccountExtraItem[]) => void;
  setTime: (list: Array<{ id: number; time: number }>) => void;
}

const initialState: IStoreState = {
  list: [],
};

const initialDispatcher = {
  setList: () => {},
  setTime: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo<IStoreDispatcher>(() => {
    function setList(list) {
      setState((draft) => {
        draft.list = list;
      });
    }

    function setTime(timeList) {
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
    };
  }, [setState]);

  useMount(() => {
    const initData = async () => {
      try {
        const { data: res } = await services.officialAccount.getList();
        dispatcher.setList(res.list);
      } catch (err) {
        Message.warning({
          title: err.response.data.message,
          className: 'message-filled',
        });
      }
    };

    initData();
  });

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
