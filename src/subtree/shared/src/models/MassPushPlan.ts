import { Wechat } from 'wechat-mp-specs/typings/message';
import PushPlanModel, { IAddPushPlanBody, IPushPlanDetail } from './PushPlan';

export interface IMassPushAddBody extends IAddPushPlanBody {
  isToAll: boolean;
}

export interface IMassPushPlanDetail extends IPushPlanDetail {
  isToAll: boolean;
}

export interface IMassPushPreviewInfo {
  oid: number;
  message: Wechat.Message.IMessageItem;
  isName: boolean;
  toUser: string;
}

export default class MassPushPlanModel {
  static get defaultAddBody(): IMassPushAddBody {
    return {
      ...PushPlanModel.getDefaultAddBody(),
      messageList: [
        {
          msgType: 'text',
          data: {
            content: '',
          },
        },
      ],
      isToAll: true,
    };
  }
}
