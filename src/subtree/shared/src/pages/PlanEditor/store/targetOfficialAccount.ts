import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';

interface State {
  targetOfficialAccountState: IGetPushPlanAccruedNumInfo['officialAccountList'];
}

interface Dispatcher extends CoolStore.Dispatch<State> {
  setTargetOfficialAccountState: (
    setState: CoolStore.SetState<State>,
    payload: State['targetOfficialAccountState'],
  ) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { targetOfficialAccountState: [] },
  dispatcher: {
    setTargetOfficialAccountState(setState, payload) {
      setState((draft) => {
        draft.targetOfficialAccountState = payload;
      });
    },
  },
};

export default store;
