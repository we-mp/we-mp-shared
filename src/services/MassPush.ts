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
    const statusFilter = filters.find((item) => item.code === EGetPushPlanListFiltersCode.STATUS);

    const { data } = await request.get<IResponse<IPage<IGetMassTaskListItem>>>('/api/mass/task/list', {
      params: {
        page,
        page_size: pageSize,
        status: statusFilter ? statusFilter.data : undefined,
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

          const newItem: IPushPlanItem = {
            id,
            name,
            createTime,
            status,
            actualNum,
            accruedNum,
            officialList,
            pushTime,
            lastPushTime: 0,
            nextPushTime: 0,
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

          // STEP: 根据情况显示下一次推送时间
          const isOverPushTime = +new Date() > pushTime;
          // 暂停的任务理论上也没有下次推送时间
          newItem.nextPushTime = isOverPushTime || item.status === EPushPlanStatus.PAUSE ? 0 : pushTime;
          newItem.lastPushTime = isOverPushTime ? pushTime : 0;

          return newItem;
        }),
      },
    };

    return result;
  }

  async getListData() {
    const { data: res } = await request.get<IResponse<IPushPlanStatusRadio>>('/api/mass/task/status/statistics');

    return res;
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

  async batchDelete(ids: number[]) {
    return Promise.all(ids.map((id) => request.delete(`/api/mass/task/delete/${id}`)));
  }

  async getTaskErrors(planId: number) {
    const res = await request.get<
      IResponse<{
        errors: Array<{
          id: number;
          nickname: string;
          headImg: string;
          fail: string;
        }>;
      }>
    >(`/api/mass/task/errors/${planId}`);
    return res.data;
  }
}
