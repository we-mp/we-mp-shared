import { History } from 'stateshot';
import { usePersistFn } from 'cool-hooks';
import { useCallback, useMemo, useState } from 'react';

interface StateWrapper<T> {
  data: T;
}

export default function useEditHistory<T>(initialState?: T) {
  const history = useMemo(
    () => new History<StateWrapper<T>>({ initialState: initialState ? { data: initialState } : undefined }),
    [initialState],
  );
  const [stateCopy, setStateCopy] = useState<T | undefined>(initialState);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const updateUndoRedo = usePersistFn(() => {
    const { hasRedo, hasUndo } = history;
    setCanRedo(hasRedo);
    setCanUndo(hasUndo);
  });

  const push = useCallback(
    (state: T) => {
      history.pushSync({ data: state });
      updateUndoRedo();
    },
    [history, updateUndoRedo],
  );

  const undo = usePersistFn(() => {
    if (!canUndo) return undefined;
    const state = (history.undo() as History<StateWrapper<T>>).get();
    updateUndoRedo();

    setStateCopy(state.data);

    return state.data;
  });

  const redo = usePersistFn(() => {
    if (!canRedo) return undefined;

    const state = (history.redo() as History<StateWrapper<T>>).get();
    updateUndoRedo();

    setStateCopy(state.data);
    return state.data;
  });

  const reset = usePersistFn(() => {
    history.reset();
    setCanUndo(false);
    setCanRedo(false);
  });

  return {
    stateCopy,
    canRedo,
    canUndo,
    push,
    undo,
    redo,
    reset,
    setStateCopy,
  };
}
