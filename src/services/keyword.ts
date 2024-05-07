/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IGetReplyKeywordsPlan,
  IGetReplyKeywordsPlanListRes,
  IKeywordDetailPostObj,
  IReplyKeywordsPlanSyncRepeat,
} from '@/subtree/shared/src/models/keyword';
import { Wechat } from 'wechat-mp-specs/typings/message';
import getBatchResultList from '../libs/getBatchResultList';
import { multipleImage } from '../libs/message.handle';
import { getDelayMessageList, getIntervalList, getIntervalType, getMessageList } from '../libs/messageInterval';
import { EMessageIntervalType, TimeToSeconds, TimeType } from '../models/MessageInterval';
import { IMiniProgramCheckResult } from '../models/MiniProgram';
import { IPlanBatchResultItem } from '../models/Plan';

export default class {
  async getPlanList(id: number, page: number, pageSize: number, extra?: Record<string, any>) {
    const res = await request.get<IResponse<IGetReplyKeywordsPlanListRes>>('/api/keyword/find', {
      params: {
        target_official_id: id,
        page,
        page_size: pageSize,
        ...extra,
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

  async getPlanDetail(planId: number): Promise<IKeywordDetailPostObj> {
    const res = await request.get<IResponse<IGetReplyKeywordsPlan>>(`/api/keyword/get/${planId}`);
    const {
      id,
      name,
      unTagIds,
      tagIds,
      state,
      keywordList,
      replyList,
      delayReplyList = [],
      tagReplyList,
    } = res.data.data;
    return {
      id,
      name,
      unTagIds,
      tagIds,
      state,
      keywordList,
      replyList: multipleImage(replyList.length > 0 ? replyList : getMessageList(delayReplyList)),
      intervalList: replyList.length
        ? replyList.map((item, index) => ({
            value: 0,
            type: TimeToSeconds.SECOND,
            id: index,
          }))
        : getIntervalList(delayReplyList),
      intervalType: replyList.length ? EMessageIntervalType.ALL : getIntervalType(delayReplyList),
      customStatus: true,
      customReplyList: tagReplyList.map((item) => ({ ...item, replyList: multipleImage(item.replyList) })),
    };
  }

  async getPlanReplyList(id: number): Promise<Wechat.Message.IMessageItem[]> {
    const res = await request.get<IResponse<IGetReplyKeywordsPlan>>(`/api/keyword/get/${id}`);
    const { replyList, delayReplyList = [] } = res.data.data;
    return multipleImage(replyList.length > 0 ? replyList : getMessageList(delayReplyList));
  }

  async getPlanReplyIntervalSeconds(id: number): Promise<number> {
    const res = await request.get<IResponse<IGetReplyKeywordsPlan>>(`/api/keyword/get/${id}`);
    const { replyList, delayReplyList = [] } = res.data.data;
    const intervalList = getIntervalList(delayReplyList);
    return replyList.length > 0 ? 0 : intervalList.reduce((total, item) => total + item.type * Number(item.value), 0);
  }

  async batchGetPlanReplyIntervalSeconds(ids: number[]) {
    return await Promise.all(
      ids.map(async (id) => {
        return await this.getPlanReplyIntervalSeconds(id);
      }),
    );
  }

  async checkMessage(officialIds: number[], messageList: Wechat.Message.IMessageItem[]) {
    const res = await request.post<IResponse<IMiniProgramCheckResult>>('/api/mini_program/check_msg', {
      officialIds,
      items: messageList,
    });
    return res.data;
  }

  async addNewPlan(plan: IKeywordDetailPostObj, officialId: number) {
    const isInterval = plan.intervalType === EMessageIntervalType.Interval;

    let messageList: IGetReplyKeywordsPlan['delayReplyList'] = [
      {
        execTime: 0,
        unit: TimeType.SECOND,
        replyList: plan.replyList,
      },
    ];

    if (isInterval) {
      messageList = getDelayMessageList(plan.replyList, plan.intervalList);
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
    plan.customReplyList = plan.customReplyList.map((item) => {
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

    const res = await request.post('/api/keyword/insert', {
      ...plan,
      replyList: [],
      delayReplyList: messageList,
      targetOfficialAccountId: Number(officialId),
      individualizationStatus: 'runing',
      tagReplyList: plan.customReplyList,
    });

    return res.data;
  }

  async putPlan(plan: IKeywordDetailPostObj, id: number) {
    const isInterval = plan.intervalType === EMessageIntervalType.Interval;
    let messageList: IGetReplyKeywordsPlan['delayReplyList'] = [
      {
        execTime: 0,
        unit: TimeType.SECOND,
        replyList: plan.replyList,
      },
    ];

    if (isInterval) {
      messageList = getDelayMessageList(plan.replyList, plan.intervalList);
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
    plan.customReplyList = plan.customReplyList.map((item) => {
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

    const res = await request.put('/api/keyword/update', {
      ...plan,
      replyList: [],
      delayReplyList: messageList,
      targetOfficialAccountId: Number(id),
      individualizationStatus: 'runing',
      tagReplyList: plan.customReplyList,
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

  async batchSync(officialId: number, targetOfficialIds: number[], planIds: number[]) {
    const res = await request.put('/api/keyword/batch_copy', {
      ids: planIds,
      officialId,
      targetOfficialIds,
    });
    const { list } = res.data.data;
    return {
      list: getBatchResultList(list, '复制'),
    };
  }

  async checkDelete(id: number) {
    const res = await request.get(`/api/keyword/del/check/${id}`);
    return res.data;
  }

  async getSwitch(id: number) {
    const res = await request.get<IResponse<{ status: boolean }>>('/api/official_account/keyword_switch', {
      params: {
        official_id: id,
      },
    });
    return res.data;
  }

  async changeSwitch(id: number) {
    const res = await request.put('/api/official_account/keyword_switch', {
      id,
    });
    return res.data;
  }

  async batchDelete(ids: number[]) {
    const res = await request.put<IResponse<{ list: IPlanBatchResultItem[] }>>('/api/keyword/batch_delete', {
      ids,
    });

    const { list } = res.data.data;
    return {
      list: getBatchResultList(list, '删除'),
    };
  }

  async batchRestart(ids: number[]) {
    const res = await request.put<IResponse<{ list: IPlanBatchResultItem[] }>>('/api/keyword/batch_start', {
      ids,
    });

    const { list } = res.data.data;

    return {
      list: getBatchResultList(list, '开启'),
    };
  }

  async batchPause(ids: number[]) {
    const res = await request.put<IResponse<{ list: IPlanBatchResultItem[] }>>('/api/keyword/batch_stop', {
      ids,
    });

    const { list } = res.data.data;

    return {
      list: getBatchResultList(list, '暂停'),
    };
  }
}
