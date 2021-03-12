import { usePersistFn } from 'ahooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { History } from 'stateshot';

// interface Json {
//   [key: string]: string | number | boolean | Json | Json[];
// }

interface StateWrapper<T> {
  data: T;
}

export default function useEditHistory<T>(initalState?: T) {
  const history = useMemo(() => new History<StateWrapper<T>>(), []);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const updateUndoRedo = useCallback(() => {
    const { hasRedo, hasUndo } = history;
    setCanRedo(hasRedo);
    setCanUndo(hasUndo);
  }, [history]);

  const push = useCallback(
    (state: T) => {
      history.pushSync({ data: state });
      updateUndoRedo();
    },
    [history, updateUndoRedo],
  );

  const undo = useCallback(() => {
    const state = (history.undo() as History<StateWrapper<T>>).get();
    updateUndoRedo();
    return state;
  }, [history, updateUndoRedo]);

  const redo = useCallback(() => {
    const state = (history.redo() as History<StateWrapper<T>>).get();
    updateUndoRedo();
    return state;
  }, [history, updateUndoRedo]);

  const reset = useCallback(() => {
    history.reset();
    setCanUndo(false);
    setCanRedo(false);
  }, [history]);

  return {
    canRedo,
    canUndo,
    push,
    undo,
    redo,
    reset,
  };
}
