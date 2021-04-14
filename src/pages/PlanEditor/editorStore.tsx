import { useImmerState } from 'cool-hooks';
import React, { createContext, PropsWithChildren, useContext, useMemo } from 'react';

import baseStore from './store/base';
import planInfoStore from './store/planInfo';
import postStateStore from './store/postState';
import accruedNumInfoStore from './store/accruedNumInfo';
import targetOfficialAccountStore from './store/targetOfficialAccount';

export type IStoreState = typeof initialState;
type IStoreDispatcher = ReturnType<typeof useCreateDispatcher>;
type SetState<STATE> = (callback: (draft: STATE) => void) => void;
type ISetState = SetState<IStoreState>;
type DispatcherWithoutDraft<T extends Record<string, (draft: Record<string, any>, ...args: any[]) => void>> = {
  [P in keyof T]: (...args: RemoveFirstFromTuple<Parameters<T[P]>>) => void;
};

function wrapperDispatcher<STATE, Dispatcher extends CoolStore.Dispatch<STATE>>(
  setState: SetState<STATE>,
  dispatcher?: Dispatcher,
) {
  const result = {};
  if (dispatcher) {
    Object.keys(dispatcher).forEach((key) => {
      result[key] = (...args: any[]) => {
        dispatcher![key](setState, ...args);
      };
    });
  }
  return result as DispatcherWithoutDraft<Dispatcher>;
}

const useCreateDispatcher = ({ setState }: { setState: ISetState }) =>
  useMemo(
    () => ({
      setState,
      ...wrapperDispatcher(setState, planInfoStore.dispatcher),
      ...wrapperDispatcher(setState, baseStore.dispatcher),
      ...wrapperDispatcher(setState, targetOfficialAccountStore.dispatcher),
      ...wrapperDispatcher(setState, postStateStore.dispatcher),
      ...wrapperDispatcher(setState, accruedNumInfoStore.dispatcher),
    }),
    [setState],
  );

const initialState = {
  ...planInfoStore.initialState,
  ...baseStore.initialState,
  ...targetOfficialAccountStore.initialState,
  ...postStateStore.initialState,
  ...accruedNumInfoStore.initialState,
};

const stateCtx = createContext<IStoreState>(initialState);
// @ts-ignore 没有默认值
const dispatcherCtx = createContext<IStoreDispatcher>({});

const Provider = ({ children }: PropsWithChildren<{}>) => {
  const [state, setState] = useImmerState(initialState);

  const dispatcher = useCreateDispatcher({
    setState,
  });

  return (
    <stateCtx.Provider value={state}>
      <dispatcherCtx.Provider value={dispatcher}>{children}</dispatcherCtx.Provider>
    </stateCtx.Provider>
  );
};

const editorStore = {
  useState: () => useContext(stateCtx),
  useDispatcher: () => useContext(dispatcherCtx),
  Provider,
};
export default editorStore;
