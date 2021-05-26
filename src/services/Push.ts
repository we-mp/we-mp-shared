import request from '@/libs/request';
import { IOfficeAccountItem } from '../models/OfficialAccount';
import { IPushPlanItemType } from '../models/PushPlan';

import {
  EPushPlanItemType,
  EPushPlanStatus,
  IPushPlanItem,
  IPushPlanRecordItem,
  IPushPlanStatusRadio,
} from '../models/PushPlanNew';
import { IPushSchedule } from '../models/PushSchedule';
import { IPushTargetType } from '../models/PushTarget';

export enum EGetPushPlanListFiltersCode {
  STATUS = 1,
  TYPE,
}
export type IGetPushPlanListFilters =
  | { code: EGetPushPlanListFiltersCode.STATUS; data: EPushPlanStatus }
  | { code: EGetPushPlanListFiltersCode.TYPE; data: EPushPlanItemType };

interface IGetPushPlanItem {
  /** 计划ID  */ id: number;
  /** 计划名称  */
  name: string;
  /** 创建时间 */
  createTime: number;
  /** 推送时间  */
  pushTime: number;
  /** 上次推送时间 */
  lastTime: number;
  /** 下次推送时间 */
  nextTime: number;
  /** 推送对象类型 */
  targetType: IPushTargetType;
  /** 预估推送人数  */
  accruedNum: number;
  /** 实际推送人数  */
  actualNum: number;
  /** 推送公众号信息  */
  officialAccountList: IOfficeAccountItem[];
  /** 推送状态  */
  status: EPushPlanStatus;
  /** 推送类型 */
  type: IPushPlanItemType;
  pushSchedule: IPushSchedule;
  totalAccruedNum: number;
  totalActualNum: number;
  totalFailNum: number;
  totalPushNum: number;
  pushDescription: string;
  errors: Array<{ id: number; headImg: string; nickname: string; fail: string }>;
}

const GET_LIST_TYPE_FILTERS: Record<EPushPlanItemType, number> = {
  [EPushPlanItemType.ALL]: 0,
  [EPushPlanItemType.ONCE]: 1,
  [EPushPlanItemType.LOOP]: 2,
};

const GET_LIST_SORT = {
  nextPushTime: {
    asc: 7,
    desc: 8,
  },
};

export default class PushService {
  async getList(
    page = 0,
    {
      pageSize = 10,
      filters = [],
      sortBy,
      orderBy,
    }: {
      pageSize?: number;
      filters?: IGetPushPlanListFilters[];
      sortBy?: string;
      orderBy?: 'asc' | 'desc';
    } = {},
  ): Promise<IResponse<IPage<IPushPlanItem>>> {
    const statusFilter = filters.find((item) => item.code === EGetPushPlanListFiltersCode.STATUS);
    const typeFilter = filters.find((item) => item.code === EGetPushPlanListFiltersCode.TYPE);

    const { data } = await request.get<IResponse<IPage<IGetPushPlanItem>>>('/api/push_plan/find_page', {
      params: {
        page,
        page_size: pageSize,
        status: statusFilter?.data,
        filter: typeFilter ? GET_LIST_TYPE_FILTERS[typeFilter.data] : undefined,
        sort: sortBy && GET_LIST_SORT[sortBy] ? GET_LIST_SORT[sortBy][orderBy] : undefined,
      },
    });

    const result: IResponse<IPage<IPushPlanItem>> = {
      ...data,
      data: {
        ...data.data,
        list: data.data.list.map((item) => {
          const {
            id,
            name,
            createTime,
            status,
            actualNum,
            accruedNum,
            officialAccountList: officialList,
            pushTime,
            errors,
            lastTime: lastPushTime,
            nextTime: nextPushTime,
            pushSchedule,
          } = item;

          const newItem: IPushPlanItem = {
            id,
            name,
            createTime,
            status,
            actualNum,
            accruedNum,
            officialList,
            pushTime,
            lastPushTime,
            nextPushTime: 0,
            pushSchedule,
            errors,
          };

          // STEP: 根据情况显示下一次推送时间
          if (pushSchedule.type === 'once' || pushSchedule.type === 'immediately') {
            const isOverPushTime = +new Date() > pushTime;
            // 暂停的任务理论上也没有下次推送时间
            newItem.nextPushTime = isOverPushTime || item.status === EPushPlanStatus.PAUSE ? 0 : pushTime;
            newItem.lastPushTime = isOverPushTime ? pushTime : 0;
          } else {
            // 暂停的任务理论上也没有下次推送时间
            newItem.nextPushTime = item.status === EPushPlanStatus.PAUSE ? 0 : nextPushTime;
          }

          return newItem;
        }),
      },
    };

    return result;
  }

  async getListData({ type }: { type?: EPushPlanItemType } = {}) {
    const { data: res } = await request.get<IResponse<IPushPlanStatusRadio>>('/api/push_plan/status/statistics', {
      params: {
        filter: type ? GET_LIST_TYPE_FILTERS[type] : undefined,
      },
    });

    return res;
  }

  async getRecordList(planId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;

    const res = await request.get<IResponse<IPage<IPushPlanRecordItem & { items: IPushPlanRecordItem[] }>>>(
      '/api/push_plan/find_cron_records',
      {
        params: {
          id: planId,
          page: nextPage,
          page_size: nextPageSize,
        },
      },
    );

    const result: IResponse<IPage<IPushPlanRecordItem>> = {
      ...res.data,
      data: {
        ...res.data.data,
        list: [],
      },
    };

    result.data.list = res.data.data.list.map((item) => {
      const { items, ...restItem } = item;
      return {
        ...restItem,
        children: item.items.map((childItem, childItemIdx) => ({
          ...childItem,
          id: Number(`${item.id}0000${childItemIdx}`),
        })),
      };
    });

    return result;
  }

  async delete(planId: number) {
    const res = await request.delete(`/api/mass/task/delete/${planId}`);
    return res.data;
  }

  async batchDelete(ids: number[]) {
    return Promise.all(ids.map((id) => request.delete(`/api/mass/task/delete/${id}`)));
  }
}
