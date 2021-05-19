import PlanModel, { IPushPlanDetail } from '@/subtree/shared/src/models/PushPlan';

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
