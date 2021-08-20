import { Wechat } from 'wechat-mp-specs/typings/message';
import { EMessageIntervalType, IDelayMessageItem, IMessageIntervalItem } from './MessageInterval';

export interface IGetReplyFollowSettingRes {
  id: number;
  /** 是否开启设置 */
  enable: boolean;
  /** 回复内容列表 */
  replyList: Wechat.Message.IMessageItem[];
  switch: boolean;
  delayReplyList: IDelayMessageItem[];
}

export interface ISubscribePostObj {
  id: number;
  /** 是否开启设置 */
  enable: boolean;
  /** 回复内容列表 */
  replyList: Wechat.Message.IMessageItem[];
  switch: boolean;
  intervalList: IMessageIntervalItem[];
  intervalType: EMessageIntervalType;
}

export interface IGetReplyFollowLastOfiicialAccountsActivedTime {
  officialAccountList: Array<{
    /** 公众号id */
    id: number;
    /** 最新设置时间 */
    time: number;
  }>;
}
