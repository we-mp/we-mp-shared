import { useMemo, useState } from 'react';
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

  function updateUndoRedo() {
    const { hasRedo, hasUndo } = history;
    setCanRedo(hasRedo);
    setCanUndo(hasUndo);
  }

  function push(state: T) {
    history.pushSync({ data: state });
    updateUndoRedo();
  }

  function undo() {
    const state = (history.undo() as History<StateWrapper<T>>).get();
    updateUndoRedo();
    return state;
  }

  function redo() {
    const state = (history.redo() as History<StateWrapper<T>>).get();
    updateUndoRedo();
    return state;
  }

  function reset() {
    history.reset();
    setCanUndo(false);
    setCanRedo(false);
  }

  return {
    canRedo,
    canUndo,
    push,
    undo,
    redo,
    reset,
  };
}
