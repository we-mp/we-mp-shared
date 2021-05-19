type SetState<STATE> = (callback: (draft: STATE) => void) => void;

type DispatcherWithoutDraft<T extends Record<string, (draft: Record<string, any>, ...args: any[]) => void>> = {
  [P in keyof T]: (...args: RemoveFirstFromTuple<Parameters<T[P]>>) => void;
};

export function wrapperDispatcher<STATE, Dispatcher extends CoolStore.Dispatch<STATE>>(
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
