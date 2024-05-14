/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IGetReplyFollowLastOfiicialAccountsActivedTime,
  IGetReplyFollowSettingRes,
  ISubscribePostObj,
} from '../models/Subscribe';
import { IMiniProgramCheckResult } from '@/subtree/shared/src/models/MiniProgram';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { getDelayMessageList, getIntervalList, getIntervalType, getMessageList } from '../libs/messageInterval';
import { EMessageIntervalType, IMessageIntervalItem, TimeToSeconds, TimeType } from '../models/MessageInterval';
import { multipleImage } from '../libs/message.handle';

export default class {
  async getList(planId: number): Promise<ISubscribePostObj> {
    const res = await request.get<IResponse<IGetReplyFollowSettingRes>>(`/api/subscription/get_by_official/${planId}`);
    const { id, enable, switch: open, replyList, delayReplyList = [] } = res.data.data;

    return {
      id,
      enable,
      switch: open,
      replyList: multipleImage(replyList.length > 0 ? replyList : getMessageList(delayReplyList)),
      intervalList: replyList.length
        ? replyList.map((item, index) => ({
            value: 0,
            type: TimeToSeconds.SECOND,
            id: index,
          }))
        : getIntervalList(delayReplyList),
      intervalType: replyList.length ? EMessageIntervalType.ALL : getIntervalType(delayReplyList),
    };
  }

  async getSwitch(planId: number): Promise<boolean> {
    const res = await request.get<IResponse<IGetReplyFollowSettingRes>>(`/api/subscription/get_by_official/${planId}`);
    return res.data.data.switch;
  }

  async checkMessage(officialIds: number[], messageList: Wechat.Message.IMessageItem[]) {
    const res = await request.post<IResponse<IMiniProgramCheckResult>>('/api/mini_program/check_msg', {
      officialIds,
      items: messageList,
    });
    return res.data;
  }

  // async save(id: number, replyList: Wechat.Message.IMessageItem[]) {
  //   const res = await request.post('/api/subscription/insert', {
  //     targetOfficialAccountId: id,
  //     replyList,
  //   });
  //   return res.data;
  // }

  async save(
    id: number,
    replyList: Wechat.Message.IMessageItem[],
    extraOptions: { intervalList?: IMessageIntervalItem[] } = {},
  ) {
    const intervalList = extraOptions.intervalList ?? [];
    let messageList: IGetReplyFollowSettingRes['delayReplyList'] = [];
    if (intervalList.length > 0) {
      messageList = getDelayMessageList(replyList, intervalList);
    } else if (replyList.length > 0) {
      messageList = [
        {
          replyList,
          execTime: 0,
          unit: TimeType.SECOND,
        },
      ];
    }

    // CONDI: 去除无用数据
    messageList = messageList.map((item) => {
      return {
        ...item,
        replyList: item.replyList.map((nextItem) => {
          if (nextItem.msgType === 'activeqrcode') {
            return { ...nextItem, data: { id: nextItem.data.id, name: '', images: [] } };
          } else {
            return nextItem;
          }
        }),
      };
    });

    const res = await request.post('/api/subscription/insert', {
      targetOfficialAccountId: id,
      delayReplyList: messageList,
    });
    return res.data;
  }

  async getReplySettingFollowTime(ids: number[]) {
    const res = await request.post<IResponse<IGetReplyFollowLastOfiicialAccountsActivedTime>>(
      '/api/subscription/find_by_official',
      {
        ids,
      },
    );

    return res.data;
  }

  async sync(id: number, ids: number[]) {
    const res = await request.post('/api/subscription/sync', {
      officialAccountId: id,
      targetOfficialAccountIds: ids,
    });
    return res.data;
  }

  async changeSwitch(planId: number) {
    const res = await request.post('/api/subscription/switch', {
      id: planId,
    });
    return res.data;
  }
}
