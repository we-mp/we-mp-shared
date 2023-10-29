import { history } from 'ice';
import { Message } from '@cool/cool-ui';
import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

interface IStoreState {
  isLogin: boolean;
}

interface IStoreDispatcher {
  loginOut: () => void;
}

const initialState: IStoreState = {
  isLogin: false,
};

const initialDispatcher: IStoreDispatcher = {
  loginOut: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);
const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);
  const dispatcher = useMemo(() => {
    function loginOut() {
      setState((draft) => {
        draft.isLogin = false;
      });

      localStorage.removeItem('tokenInfo');
      localStorage.removeItem('token');
      history.replace('/');
      Message.success({
        title: '退出成功',
        className: 'message-filled',
        duration: 1200,
      });
    }

    return {
      loginOut,
    };
  }, [setState]);

  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const LoginStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};

export default LoginStore;
