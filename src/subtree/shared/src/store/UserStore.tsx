import services from '@/services';
import { IUserInfo } from '@/subtree/shared/src/models/login';
import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import { history } from 'ice';
import { Message } from '@cool/cool-ui';
import catchAndShowError from '../libs/catchAndShowError';

interface IStoreState {
  isLogin: boolean;
  userInfo: IUserInfo;
}

interface IStoreDispatcher {
  initUserInfo: () => void;
  loginOut: () => void;
}

const initialState: IStoreState = {
  isLogin: false,
  userInfo: {
    id: 0,
    headImgUrl: '',
    nickname: '',
  },
};

const initialDispatcher: IStoreDispatcher = {
  initUserInfo: () => {},
  loginOut: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo(() => {
    async function initUserInfo() {
      try {
        const res = await services.login.getUserInfo();
        setState((draft) => {
          draft.userInfo = res.data;
          draft.isLogin = true;
        });
      } catch (err) {
        catchAndShowError(err);
      }
    }

    function loginOut() {
      setState((draft) => {
        draft.isLogin = false;
        draft.userInfo = {
          id: 0,
          headImgUrl: '',
          nickname: '',
        };
      });

      localStorage.removeItem('tokenInfo');
      history.replace('/');
      Message.success({
        title: '退出成功',
        className: 'message-filled',
        duration: 1200,
      });
    }

    return {
      initUserInfo,
      loginOut,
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
