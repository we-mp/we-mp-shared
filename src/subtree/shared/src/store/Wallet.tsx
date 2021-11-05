import services from '@/services';
import React, { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';
import catchAndShowError from '../libs/catchAndShowError';
import { IWalletInfo } from '../models/Wallet';

interface IStoreState {
  walletInfo: IWalletInfo;
}

interface IStoreDispatcher {
  initData: () => void;
}

const initialState: IStoreState = {
  walletInfo: {
    id: 0,
    balance: 0,
  },
};

const initialDispatcher: IStoreDispatcher = {
  initData: () => {},
};

const stateCtx = createContext<IStoreState>(initialState);
const dispatcherCtx = createContext<IStoreDispatcher>(initialDispatcher);

const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useState(initialState);
  const dispatcher = useMemo(() => {
    async function initData() {
      try {
        const res = await services.wallet.getWalletInfo();
        setState({
          walletInfo: res.data,
        });
      } catch (err) {
        catchAndShowError(err);
      }
    }
    return {
      initData,
    };
  }, []);
  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const WalletStore = {
  Provider,
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
};

export default WalletStore;
