import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

interface State {
  accruedNumInfo: IGetPushPlanAccruedNumInfo;
  accruedNumInfoLoading: boolean;
}
type IReloadAccruedNumInfoReq = Parameters<typeof services.plan.getAccruedNum>[0];

interface Dispatcher extends CoolStore.Dispatch<State> {
  setAccruedNumInfo: (setState: CoolStore.SetState<State>, payload: State['accruedNumInfo']) => void;
  reloadAccruedNumInfo: (setState: CoolStore.SetState<State>, payload: IReloadAccruedNumInfoReq) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { accruedNumInfo: { total: 0, officialAccountList: [] }, accruedNumInfoLoading: false },
  dispatcher: {
    setAccruedNumInfo(setState, payload) {
      setState((draft) => {
        draft.accruedNumInfo = payload;
      });
    },
    async reloadAccruedNumInfo(setState, payload) {
      setState((draft) => {
        draft.accruedNumInfoLoading = true;
      });
      try {
        const { data: res } = await services.plan.getAccruedNum(payload);
        setState((draft) => {
          draft.accruedNumInfo = res;
          draft.accruedNumInfoLoading = false;
        });
      } catch (err) {
        catchAndShowError(err);
      }
    },
  },
};

export default store;
