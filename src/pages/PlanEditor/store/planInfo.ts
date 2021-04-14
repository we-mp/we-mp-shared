import PlanModel, { IPushPlanDetail } from '@/models/Plan';

interface State {
  planInfo: IPushPlanDetail;
}

interface Dispatcher extends CoolStore.Dispatch<State> {
  setPlanInfo: (setState: CoolStore.SetState<State>, info: IPushPlanDetail) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { planInfo: PlanModel.getDefaultDetail() },
  dispatcher: {
    setPlanInfo(setState, info) {
      setState((draft) => {
        Object.assign(draft.planInfo, info);
      });
    },
  },
};

export default store;
