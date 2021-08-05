import request from '@/libs/request';
import {
  IGetReplyKeywordsPlan,
  IGetReplyKeywordsPlanListRes,
  IReplyKeywordsPlanSyncRepeat,
} from '@/subtree/shared/src/models/keyword';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { getDelayMessageList, getMessageList } from '../libs/messageInterval';
import { IMiniProgramCheckResult } from '../models/MiniProgram';
import { IMessageIntervalItem, TimeType } from '../models/Subscribe';

export default class {
  async getPlanList(id: number, page: number, pageSize: number) {
    const res = await request.get<IResponse<IGetReplyKeywordsPlanListRes>>('/api/keyword/find', {
      params: {
        target_official_id: id,
        page,
        page_size: pageSize,
      },
    });
    return res.data;
  }

  async updatePlanStatus(id: number) {
    const res = await request.put('/api/keyword/update_state', {
      id,
    });

    return res.data;
  }

  async getPlanDetail(id: number) {
    const res = await request.get<IResponse<IGetReplyKeywordsPlan>>(`/api/keyword/get/${id}`);
    return res.data;
  }

  async getPlanReplyList(id: number): Promise<Wechat.Message.IMessageItem[]> {
    const res = await request.get<IResponse<IGetReplyKeywordsPlan>>(`/api/keyword/get/${id}`);
    const { replyList, delayReplyList } = res.data.data;
    return replyList.length > 0 ? replyList : getMessageList(delayReplyList);
  }

  async checkMessage(officialIds: number[], messageList: Wechat.Message.IMessageItem[]) {
    const res = await request.post<IResponse<IMiniProgramCheckResult>>('/api/mini_program/check_msg', {
      officialIds,
      items: messageList,
    });
    return res.data;
  }

  async addNewPlan(
    plan: IGetReplyKeywordsPlan,
    id: number,
    extraOptions: { isInterval?: boolean; intervalList?: IMessageIntervalItem[] } = {},
  ) {
    const isInterval = extraOptions.isInterval ?? false;
    const intervalList = extraOptions.intervalList ?? [];
    let messageList: IGetReplyKeywordsPlan['delayReplyList'] = [
      {
        execTime: 0,
        unit: TimeType.SECOND,
        replyList: plan.replyList,
      },
    ];

    if (isInterval) {
      messageList = getDelayMessageList(plan.replyList, intervalList);
    }

    const res = await request.post('/api/keyword/insert', {
      ...plan,
      replyList: [],
      delayReplyList: messageList,
      targetOfficialAccountId: Number(id),
    });

    return res.data;
  }

  async putPlan(
    plan: IGetReplyKeywordsPlan,
    id: number,
    extraOptions: { isInterval?: boolean; intervalList?: IMessageIntervalItem[] } = {},
  ) {
    const isInterval = extraOptions.isInterval ?? false;
    const intervalList = extraOptions.intervalList ?? [];
    let messageList: IGetReplyKeywordsPlan['delayReplyList'] = [
      {
        execTime: 0,
        unit: TimeType.SECOND,
        replyList: plan.replyList,
      },
    ];

    if (isInterval) {
      messageList = getDelayMessageList(plan.replyList, intervalList);
    }

    const res = await request.put('/api/keyword/update', {
      ...plan,
      replyList: [],
      delayReplyList: messageList,
      targetOfficialAccountId: Number(id),
    });

    return res.data;
  }

  async deletePlan(planId: number, OAId: number) {
    const res = await request.delete('/api/keyword/delete', {
      data: {
        planId,
        officialId: OAId,
      },
    });

    return res.data;
  }

  async deletePlanEnsure(planId: number, OAId: number) {
    const res = await request.post('/api/keyword/compulsory/delete', {
      kid: planId,
      officialId: OAId,
    });
    return res.data;
  }

  async checkPlanSync(OAId: number, OAIds: number[], type: string, planId?: number) {
    const checkObj: {
      officialAccountId: number;
      targetOfficialAccountIds: number[];
      type: string;
      id?: number;
    } = {
      officialAccountId: Number(OAId),
      targetOfficialAccountIds: OAIds,
      type,
    };

    if (planId) {
      checkObj.id = planId;
    }
    const res = await request.put<IResponse<IReplyKeywordsPlanSyncRepeat>>('/api/keyword/check_sync', {
      ...checkObj,
    });

    return res.data;
  }

  async syncPlan(OAId: number, OAIds: number[], type: string, planId?: number) {
    const syncObj: {
      officialAccountId: number;
      targetOfficialAccountIds: number[];
      type: string;
      id?: number;
    } = {
      officialAccountId: Number(OAId),
      targetOfficialAccountIds: OAIds,
      type,
    };

    if (planId) {
      syncObj.id = planId;
    }

    const res = await request.put('/api/keyword/sync', {
      ...syncObj,
    });
    return res.data;
  }

  async checkDelete(id: number) {
    const res = await request.get(`/api/keyword/del/check/${id}`);
    return res.data;
  }

  async changeSwitch(id: number) {
    const res = await request.put('/api/official_account/keyword_switch', {
      id,
    });
    return res.data;
  }
}
