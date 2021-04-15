import PlanModel, { IAddPushPlanBody, IPushPlanItemType } from '@/models/Plan';

interface State {
  postState: IAddPushPlanBody;
  isSavingPostState: boolean;
}
type IMessageItem = Wechat.Message.IMessageItem;

interface Dispatcher extends CoolStore.Dispatch<State> {
  setPostState: (setState: CoolStore.SetState<State>, payload: State['postState']) => void;
  putMessage: <T extends IMessageItem>(setState: CoolStore.SetState<State>, itemIdx: number, item: T) => void;
  handleMessageTypeChange: (
    setState: CoolStore.SetState<State>,
    itemIdx: number,
    value: IMessageItem['msgType'],
  ) => void;
  setOfficialAccountIds: (setState: CoolStore.SetState<State>, choseIds: number[]) => void;
  handlePushTimeChange: (setState: CoolStore.SetState<State>, pushTime: number, pushType: IPushPlanItemType) => void;
  setIsSavingPostState: (setState: CoolStore.SetState<State>, isSaving: boolean) => void;
}

const store: CoolStore.Store<State, Dispatcher> = {
  initialState: { postState: PlanModel.getDefaultAddBody(), isSavingPostState: false },
  dispatcher: {
    setPostState(setState, payload) {
      setState((draft) => {
        Object.assign(draft.postState, payload);
      });
    },
    putMessage(setState, itemIdx, item) {
      setState((draft) => {
        draft.postState.message = item;
      });
    },
    handleMessageTypeChange(setState, itemIdx, value) {
      setState((draft) => {
        draft.postState.message.msgType = value;
        let item = draft.postState.message;

        // TODO: 补全默认值
        switch (value) {
          case 'news':
            item = draft.postState.message as Wechat.Message.IMessageNewsItem;

            if (!item.data.articles || item.data.articles.length === 0) {
              (draft.postState.message as Wechat.Message.IMessageNewsItem).data.articles = [
                {
                  title: '',
                  url: '',
                  picUrl: '',
                  description: '',
                },
              ];
            }
            break;

          case 'mpNews':
            item = draft.postState.message as Wechat.Message.IMessageMpNewsItem;

            if (!item.data.articles || item.data.articles.length === 0) {
              (draft.postState.message as Wechat.Message.IMessageMpNewsItem).data.mediaId = '';
              (draft.postState.message as Wechat.Message.IMessageMpNewsItem).data.articles = [
                {
                  title: '',
                  type: 'official',
                  picUrl: '',
                  description: '',
                  mediaId: 0,
                },
              ];
            }
            break;

          default:
            break;
        }
      });
    },
    setOfficialAccountIds(setState, choseIds) {
      setState((draft) => {
        draft.postState.targetOfficialAccountIds = choseIds;
      });
    },
    handlePushTimeChange(setState, pushTime, pushType) {
      setState((draft) => {
        draft.postState.pushTime = pushTime;
        draft.postState.pushType = pushType;
      });
    },
    async setIsSavingPostState(setState, isSaving) {
      setState((draft) => {
        draft.isSavingPostState = isSaving;
      });
    },
  },
};

export default store;
