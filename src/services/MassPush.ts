/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { EPushPlanStatus, IPushPlanItem, IPushPlanStatusRadio } from '../models/PushPlanNew';
import { EGetPushPlanListFiltersCode, IGetPushPlanListFilters } from './Push';

interface IGetMassTaskListItem {
  id: number;
  name: string;
  createTime: number;
  pushTime: number;
  accruedNum: number;
  actualNum: number;
  officialAccountList: IPushPlanItem['officialList'];
  status: EPushPlanStatus;
  totalAccruedNum: number;
  totalActualNum: number;
  totalFailNum: number;
  totalPushNum: number;
  pushType:
    | 'immediately' // 立即推送
    | 'once'; // 定时推送;
  errors: IPushPlanItem['errors'];
}

export default class MassPushService {
  async getList(
    page = 0,
    {
      pageSize = 10,
      filters = [],
    }: {
      pageSize?: number;
      filters?: IGetPushPlanListFilters[];
    } = {},
  ): Promise<IResponse<IPage<IPushPlanItem>>> {
    if (filters[0] && filters[0].code === EGetPushPlanListFiltersCode.STATUS) {
      const res = await this.getList(page, { pageSize: 100 });

      const list = res.data.list.filter((item) => item.status === filters[0].data);

      return {
        ...res,
        data: {
          ...res.data,
          list,
          total: list.length,
          last: list.length < pageSize,
        },
      };
    }

    const { data } = await request.get<IResponse<IPage<IGetMassTaskListItem>>>('/api/mass/task/list', {
      params: {
        page,
        page_size: pageSize,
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
            pushType,
            errors,
          } = item;
          const isOverPushTime = +new Date() > pushTime;

          const newItem: IPushPlanItem = {
            id,
            name,
            createTime,
            status,
            actualNum,
            accruedNum,
            officialList,
            pushTime,
            lastPushTime: isOverPushTime ? pushTime : 0,
            nextPushTime: isOverPushTime || item.status === EPushPlanStatus.PAUSE ? 0 : pushTime, // 暂停的任务理论上也没有下次推送时间
            pushSchedule:
              pushType === 'immediately'
                ? {
                    type: 'immediately',
                    data: pushTime,
                  }
                : {
                    type: 'once',
                    data: pushTime,
                  },
            errors,
          };

          return newItem;
        }),
      },
    };

    return result;
  }

  async getListData(): Promise<IResponse<IPushPlanStatusRadio>> {
    const res = await this.getList(0, { pageSize: 100 });

    const result = {
      ...res,
      data: {
        total: res.data.total,
        [EPushPlanStatus.PLANNING]: 0,
        [EPushPlanStatus.PAUSE]: 0,
        [EPushPlanStatus.SUCCESS]: 0,
        [EPushPlanStatus.FAIL]: 0,
        [EPushPlanStatus.PUSHING]: 0,
        [EPushPlanStatus.DELETE]: 0,
      },
    };

    res.data.list.forEach((item) => {
      result.data[item.status] += 1;
    });

    return result;
  }

  async pause(planId: number) {
    const res = await request.put(`/api/mass/task/stop/${planId}`);
    return res.data;
  }

  async restart(planId: number) {
    const res = await request.put(`/api/mass/task/start/${planId}`);
    return res.data;
  }

  async delete(planId: number) {
    const res = await request.delete(`/api/mass/task/delete/${planId}`);
    return res.data;
  }
}
