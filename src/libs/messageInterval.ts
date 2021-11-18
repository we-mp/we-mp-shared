import { Wechat } from 'wechat-mp-specs/typings/message';
import {
  EMessageIntervalType,
  IDelayMessageItem,
  IMessageIntervalItem,
  TimeToSecondObj,
  TimeToSeconds,
  TimeToTypeObj,
} from '../models/MessageInterval';

export function getMessageList(list: IDelayMessageItem[]) {
  let listResult: Wechat.Message.IMessageItem[] = [];
  list.forEach((item) => {
    listResult = listResult.concat(item.replyList);
  });
  return listResult;
}

export function getDelayMessageList(replyList: Wechat.Message.IMessageItem[], intervalList: IMessageIntervalItem[]) {
  const tempList: IDelayMessageItem[] = [];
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

// 根据接口返回的delayReplyList 构造 延迟数组
export function getIntervalList(list: IDelayMessageItem[]) {
  const listResult: IMessageIntervalItem[] = [];
  let currentId = 0;
  list.forEach((item) => {
    // 当item的replyList是空的时候，说明该条记录无效
    if (item.replyList.length === 0) return;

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

export function getIntervalType(list: IDelayMessageItem[]) {
  let type: EMessageIntervalType = EMessageIntervalType.ALL;
  for (let i = 0, len = list.length; i < len; i += 1) {
    if (list[i].execTime > 0) {
      type = EMessageIntervalType.Interval;
      break;
    }
  }
  return type;
}
