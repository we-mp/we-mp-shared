import { Wechat } from 'wechat-mp-specs/typings/message';

import { IAddPushPlanBody } from '../../../models/PushPlan';
import { IPushSchedule } from '@/subtree/shared/src/models/PushSchedule';
import { EPushTargetType, IPushTargetFilterItem } from '@/subtree/shared/src/models/PushTarget';

function createPostStateStore<
  IPostState extends {
    messageList: IAddPushPlanBody['messageList'];
    targetOfficialAccountIds: IAddPushPlanBody['targetOfficialAccountIds'];
    targetFilters: IAddPushPlanBody['targetFilters'];
    targetType: IAddPushPlanBody['targetType'];
    pushSchedule: IAddPushPlanBody['pushSchedule'];
  },
>(postState: IPostState) {
  interface State {
    postState: IPostState;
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
    handleFilterTypeChange: (setState: CoolStore.SetState<State>, value: EPushTargetType) => void;
    handleDeleteFilter: (setState: CoolStore.SetState<State>, itemIdx: number) => void;
    handleFilterChange: (setState: CoolStore.SetState<State>, itemIdx: number, item: IPushTargetFilterItem) => void;
    handleAddFilter: (setState: CoolStore.SetState<State>, defaultValue?: IPushTargetFilterItem) => void;
    setIsSavingPostState: (setState: CoolStore.SetState<State>, isSaving: boolean) => void;
  }

  const store: CoolStore.Store<State, Dispatcher> = {
    initialState: { postState, isSavingPostState: false },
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

            case 'mpNews':
              item = draft.postState.messageList[itemIdx] as Wechat.Message.IMessageMpNewsItem;

              if (!item.data.articles || item.data.articles.length === 0) {
                (draft.postState.messageList[itemIdx] as Wechat.Message.IMessageMpNewsItem).data.mediaId = '';
                (draft.postState.messageList[itemIdx] as Wechat.Message.IMessageMpNewsItem).data.articles = [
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
        });
      },
      handleFilterTypeChange(setState, value) {
        setState((draft) => {
          draft.postState.targetType = value;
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
      handleAddFilter(setState, defaultValue?: IPushTargetFilterItem) {
        setState((draft) => {
          draft.postState.targetFilters.push(
            defaultValue || {
              type: 'sex',
              isInclude: true,
              data: [],
            },
          );
        });
      },
      async setIsSavingPostState(setState, isSaving) {
        setState((draft) => {
          draft.isSavingPostState = isSaving;
        });
      },
    },
  };

  return store;
}
export default createPostStateStore;
