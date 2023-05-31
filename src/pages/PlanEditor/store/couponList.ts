import { CouponListService } from '@/subtree/shared/src/services/CouponList';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { ICardCouponItem } from '@/subtree/shared/src/models/CouponList';
interface State {
  couponList: ICardCouponItem[];
}
interface Dispatcher extends CoolStore.Dispatch<State> {
  initCouponList: (setState: CoolStore.SetState<State>, params: { officialId: number }) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { couponList: [] },
  dispatcher: {
    initCouponList: async (setState, params: { officialId: number }) => {
      try {
        const list = await CouponListService.get(params);
        setState((draft) => {
          draft.couponList = list;
        });
      } catch (err) {
        catchAndShowError(err);
      }
    },
  },
};

export default store;
