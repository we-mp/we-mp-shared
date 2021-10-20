import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { IOfficialAccountCommonMiniProgramItem } from '@/subtree/shared/src/models/OfficialAccount';

interface State {
  miniProgramList: IOfficialAccountCommonMiniProgramItem[];
}

interface Dispatcher extends CoolStore.Dispatch<State> {
  initMiniProgramList: (setState: CoolStore.SetState<State>, ids: number[]) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { miniProgramList: [] },
  dispatcher: {
    initMiniProgramList: async (setState, ids: number[]) => {
      try {
        const { data: res } = await services.officialAccount.getCommonMiniProgram(ids);
        setState((draft) => {
          draft.miniProgramList = res;
        });
      } catch (err) {
        catchAndShowError(err);
      }
    },
  },
};

export default store;
