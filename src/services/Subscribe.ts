import request from '@/libs/request';
import {
  IGetReplyFollowLastOfiicialAccountsActivedTime,
  IGetReplyFollowSettingRes,
  IMessageIntervalItem,
  TimeType,
} from '../models/Subscribe';
import { IMiniProgramCheckResult } from '@/subtree/shared/src/models/MiniProgram';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { getDelayMessageList } from '../libs/messageInterval';

export default class {
  async getList(id: number) {
    const res = await request.get<IResponse<IGetReplyFollowSettingRes>>(`/api/subscription/get_by_official/${id}`);
    return res.data;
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
    extraOptions: { isInterval?: boolean; intervalList?: IMessageIntervalItem[] } = {},
  ) {
    const isInterval = extraOptions.isInterval ?? false;
    const intervalList = extraOptions.intervalList ?? [];
    let messageList: IGetReplyFollowSettingRes['delayReplyList'] = [
      {
        execTime: 0,
        unit: TimeType.SECOND,
        replyList,
      },
    ];
    if (isInterval) {
      messageList = getDelayMessageList(replyList, intervalList);
    }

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
    const res = await request.put('/api/subscription/switch', {
      id: planId,
    });
    return res.data;
  }
}
