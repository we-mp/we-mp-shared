interface State {
  isEditing: boolean;
  editable: boolean;
  hasInit: boolean;
  type: 'plan';
  mode: 'preview' | 'edit' | 'create';
}

interface Dispatcher extends CoolStore.Dispatch<State> {
  setIsEditing: (setState: CoolStore.SetState<State>, isEditing: boolean) => void;
  setEditable: (setState: CoolStore.SetState<State>, editable: boolean) => void;
  setHasInit: (setState: CoolStore.SetState<State>, hasInit: boolean) => void;
  setType: (setState: CoolStore.SetState<State>, type: State['type']) => void;
  setMode: (setState: CoolStore.SetState<State>, mode: State['mode']) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: {
    isEditing: false,
    editable: false,
    hasInit: false,
    type: 'plan',
    mode: 'preview',
  },
  dispatcher: {
    setEditable(setState, editable) {
      setState((draft) => {
        draft.editable = editable;
      });
    },
    setIsEditing(setState, isEditing) {
      setState((draft) => {
        draft.isEditing = isEditing;
      });
    },
    setHasInit(setState, hasInit) {
      setState((draft) => {
        draft.hasInit = hasInit;
      });
    },
    setType(setState, type) {
      setState((draft) => {
        draft.type = type;
      });
    },
    setMode(setState, mode) {
      setState((draft) => {
        draft.mode = mode;
      });
    },
  },
};

export default store;
