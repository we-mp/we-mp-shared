import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import services from '@/services';
import { IUserInfo } from '@/subtree/shared/src/models/User';

// Libs
import catchAndShowError from '../libs/catchAndShowError';
import tokenHelper from '@/libs/token';

interface IStoreState {
  userInfo: IUserInfo;
}

interface IStoreDispatcher {
  initUserInfo: () => void;
}

const initialState: IStoreState = {
  userInfo: {
    id: 0,
    headImgUrl: '',
    nickname: '',
    isAdmin: false,
    isAdminMode: false,
    experienceFunctions: [],
  },
};

const initialDispatcher: IStoreDispatcher = {
  initUserInfo: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo(() => {
    async function initUserInfo() {
      try {
        const res = await services.user.getUserInfo();
        setState((draft) => {
          draft.userInfo = res.data;

          if (res.data.isAdmin) {
            // STEP: 获取adminCode
            window.localStorage.setItem('adminCode', tokenHelper.token);
          }

          // STEP: 显示管理员
          if (window.localStorage.getItem('adminCode')) {
            // STEP: 标记为管理员模式
            draft.userInfo.isAdminMode = true;
          }
        });
      } catch (err) {
        catchAndShowError(err);
      }
    }

    return {
      initUserInfo,
    };
  }, [setState]);

  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const UserStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};

export default UserStore;
