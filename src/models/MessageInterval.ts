import { Wechat } from 'wechat-mp-specs/typings/message';

export interface IDelayMessageItem {
  execTime: number;
  unit: TimeType;
  replyList: Wechat.Message.IMessageItem[];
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
