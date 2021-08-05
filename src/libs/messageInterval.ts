import { Wechat } from 'wechat-mp-specs/typings/message';
import {
  EMessageIntervalType,
  IGetReplyFollowSettingRes,
  IMessageIntervalItem,
  TimeToSecondObj,
  TimeToSeconds,
  TimeToTypeObj,
} from '../models/Subscribe';

export function getMessageList(list: IGetReplyFollowSettingRes['delayReplyList']) {
  let listResult: Wechat.Message.IMessageItem[] = [];
  list.forEach((item) => {
    listResult = listResult.concat(item.replyList);
  });
  return listResult;
}

export function getDelayMessageList(replyList: Wechat.Message.IMessageItem[], intervalList: IMessageIntervalItem[]) {
  const tempList: IGetReplyFollowSettingRes['delayReplyList'] = [];
  intervalList.forEach((item, index) => {
    if (item.value <= 0 && tempList.length > 0) {
      tempList[tempList.length - 1].replyList = tempList[tempList.length - 1].replyList.concat(replyList[index]);
    } else {
      const preExecTime = intervalList.reduce((execTime, currentValue, currentIndex) => {
        if (currentIndex >= index) {
          return execTime;
        } else {
          return execTime + currentValue.type * Number(currentValue.value);
        }
      }, 0);
      tempList.push({
        execTime: Number(item.value) * item.type + preExecTime,
        replyList: [replyList[index]],
        unit: TimeToTypeObj[item.type],
      });
    }
  });

  return tempList;
}

export function getIntervalList(list: IGetReplyFollowSettingRes['delayReplyList']) {
  const listResult: IMessageIntervalItem[] = [];
  let currentId = 0;
  list.forEach((item) => {
    const intervalItem: IMessageIntervalItem = {
      value: 0,
      type: TimeToSeconds.SECOND,
      id: currentId,
    };
    if (!item.unit) {
      intervalItem.type = TimeToSeconds.SECOND;
      intervalItem.value = item.execTime;
    } else {
      intervalItem.type = TimeToSecondObj[item.unit];
      const preExecTime = listResult.reduce(
        (execTime, currentValue) => execTime + currentValue.type * Number(currentValue.value),
        0,
      );
      intervalItem.value = Math.floor((item.execTime - preExecTime) / TimeToSecondObj[item.unit]);
    }
    listResult.push(intervalItem);
    currentId += 1;
    if (item.replyList.length > 1) {
      item.replyList.forEach((itemItem, itemIndex) => {
        if (itemIndex === 0) return;
        listResult.push({
          type: TimeToSeconds.SECOND,
          value: 0,
          id: currentId,
        });
        currentId += 1;
      });
    }
  });
  return listResult;
}

export function getIntervalType(list: IGetReplyFollowSettingRes['delayReplyList']) {
  let type: EMessageIntervalType = EMessageIntervalType.ALL;
  for (let i = 0, len = list.length; i < len; i += 1) {
    if (list[i].execTime > 0) {
      type = EMessageIntervalType.Interval;
      break;
    }
  }
  return type;
}
