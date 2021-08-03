import { Wechat } from 'wechat-mp-specs/typings/message';

export interface IGetReplyFollowSettingRes {
  id: number;
  /** 是否开启设置 */
  enable: boolean;
  /** 回复内容列表 */
  replyList: Wechat.Message.IMessageItem[];
  switch: boolean;
  delayReplyList: Array<{
    execTime: number;
    unit: TimeType;
    replyList: Wechat.Message.IMessageItem[];
  }>;
}

export interface IGetReplyFollowLastOfiicialAccountsActivedTime {
  officialAccountList: Array<{
    /** 公众号id */
    id: number;
    /** 最新设置时间 */
    time: number;
  }>;
}

export interface IMessageIntervalItem {
  id: number;
  type: TimeToSeconds;
  value: number | string;
}
export enum TimeType {
  HOUR = 'hour',
  MINUTE = 'minute',
  SECOND = 'second',
}
export enum TimeToSeconds {
  HOUR = 3600,
  MINUTE = 60,
  SECOND = 1,
}
export const TimeToSecondObj = {
  [TimeType.HOUR]: TimeToSeconds.HOUR,
  [TimeType.MINUTE]: TimeToSeconds.MINUTE,
  [TimeType.SECOND]: TimeToSeconds.SECOND,
};
export const TimeToTypeObj = {
  [TimeToSeconds.HOUR]: TimeType.HOUR,
  [TimeToSeconds.MINUTE]: TimeType.MINUTE,
  [TimeToSeconds.SECOND]: TimeType.SECOND,
};
export enum EMessageIntervalType {
  ALL,
  Interval,
}
