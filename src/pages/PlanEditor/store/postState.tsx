import PlanModel, { IAddPushPlanBody } from '@/models/Plan';
import { IPushSchedule } from '@/models/Schedule';
import { IPushTargetFilterItem, IPushTargetType } from '@/models/Target';

interface State {
  postState: IAddPushPlanBody;
  isSavingPostState: boolean;
}
type IMessageItem = Wechat.Message.IMessageItem;

interface Dispatcher extends CoolStore.Dispatch<State> {
  setPostState: (setState: CoolStore.SetState<State>, payload: State['postState']) => void;
  addMessage: (setState: CoolStore.SetState<State>) => void;
  putMessage: <T extends IMessageItem>(setState: CoolStore.SetState<State>, itemIdx: number, item: T) => void;
  deleteMessage: (setState: CoolStore.SetState<State>, itemIdx: number) => void;
  handleMessageTypeChange: (
    setState: CoolStore.SetState<State>,
    itemIdx: number,
    value: IMessageItem['msgType'],
  ) => void;
  moveMessage: (SetState: CoolStore.SetState<State>, itemIdx: number, targetIdx: number) => void;
  setOfficialAccountIds: (setState: CoolStore.SetState<State>, choseIds: number[]) => void;
  handlePushTimeChange: (setState: CoolStore.SetState<State>, payload: IPushSchedule) => void;
  handleFilterTypeChange: (setState: CoolStore.SetState<State>, value: IPushTargetType) => void;
  handleDeleteFilter: (setState: CoolStore.SetState<State>, itemIdx: number) => void;
  handleFilterChange: (setState: CoolStore.SetState<State>, itemIdx: number, item: IPushTargetFilterItem) => void;
  handleAddFilter: (setState: CoolStore.SetState<State>) => void;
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
    addMessage(setState) {
      setState((draft) => {
        draft.postState.messageList.push({
          msgType: 'text',
          data: {
            content: '',
          },
        });
      });
    },
    putMessage(setState, itemIdx, item) {
      setState((draft) => {
        draft.postState.messageList[itemIdx] = item;
      });
    },
    deleteMessage(setState, itemIdx) {
      setState((draft) => {
        draft.postState.messageList.splice(itemIdx, 1);
      });
    },
    handleMessageTypeChange(setState, itemIdx, value) {
      setState((draft) => {
        draft.postState.messageList[itemIdx].msgType = value;
        let item = draft.postState.messageList[itemIdx];

        // TODO: 补全默认值
        switch (value) {
          case 'news':
            item = draft.postState.messageList[itemIdx] as Wechat.Message.IMessageNewsItem;

            if (!item.data.articles || item.data.articles.length === 0) {
              (draft.postState.messageList[itemIdx] as Wechat.Message.IMessageNewsItem).data.articles = [
                {
                  title: '',
                  url: '',
                  picUrl: '',
                  description: '',
                },
              ];
            }
            break;

          default:
            break;
        }
      });
    },
    moveMessage(setState, itemIdx, targetIdx) {
      setState((draft) => {
        const listLen = draft.postState.messageList.length;
        if (targetIdx < 0 || targetIdx >= listLen) return;
        const tempMessage = draft.postState.messageList[itemIdx];
        draft.postState.messageList[itemIdx] = draft.postState.messageList[targetIdx];
        draft.postState.messageList[targetIdx] = tempMessage;
      });
    },
    setOfficialAccountIds(setState, choseIds) {
      setState((draft) => {
        draft.postState.targetOfficialAccountIds = choseIds;
      });
    },
    handlePushTimeChange(setState, payload) {
      setState((draft) => {
        Object.assign(draft.postState.pushSchedule, payload);
        // draft.postState.pushSchedule = payload;
      });
    },
    handleFilterTypeChange(setState, value) {
      setState((draft) => {
        draft.postState.targetType = value;

        // // STEP: 如果没有就默认现在一个
        // draft.postState.targetFilters.push({
        //   type: 'sex',
        //   isInclude: true,
        //   data: [],
        // });
      });
    },
    handleDeleteFilter(setState, itemIdx) {
      setState((draft) => {
        draft.postState.targetFilters.splice(itemIdx, 1);
      });
    },
    handleFilterChange(setState, itemIdx, item) {
      setState((draft) => {
        draft.postState.targetFilters[itemIdx] = item;
      });
    },
    handleAddFilter(setState) {
      setState((draft) => {
        draft.postState.targetFilters.push({
          type: 'sex',
          isInclude: true,
          data: [],
        });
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
