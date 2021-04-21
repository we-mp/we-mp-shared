import request from '@/libs/request';
import {
  IAddPushPlanBody,
  IGetPushPlanAccruedNumInfoBody,
  IGetPushPlanRecordInfo as IMassGetPushPlanRecordInfo,
  IMassPushPreviewInfo,
  IPushPlanDetail,
  IPushPlanItem as IMassPushListResItem,
} from '@/models/Plan';
import { IPushPlanList, IPushPlanItem, IGetPushPlanRecordInfo } from '@/subtree/shared/src/models/PushPlan';

export default class {
  async getList(page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IPage<IMassPushListResItem>>>('/api/mass/task/list', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    const { data: resData, ...restResData } = res.data;
    const { list: oldList, ...data } = resData;

    const result: IResponse<IPushPlanList> = {
      ...restResData,
      data: {
        list: [],
        ...data,
      },
    };

    result.data.list = oldList.map((oldItem) => {
      const { ...restOldItem } = oldItem;
      const newItem: IPushPlanItem = {
        ...restOldItem,
        nextTime: 0,
        targetType: 'all',
        type: 'regular',
        pushSchedule: {
          type: restOldItem.pushType,
          data: restOldItem.pushTime,
        },
        pushDescription: '',
      };

      return newItem;
    });

    return result;
  }

  async getRecordList(planId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;

    const res = await request.get<IResponse<IPage<IMassGetPushPlanRecordInfo>>>(`/api/mass/task/records/${planId}`, {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });

    const { data: resData, ...restResData } = res.data;
    const { list: oldList, ...data } = resData;

    const totalActualNum =
      oldList.length <= 0
        ? 0
        : oldList.map((item) => item.actualNum).reduce((preValue, currentValue) => preValue + currentValue);

    const list = [];
    if (oldList.length > 0) {
      list.push({
        id: 1,
        accruedNum: 0,
        actualNum: totalActualNum,
        name: '',
        officialList: oldList.map((oldItem, oldIndex) => {
          const item = {
            actualNum: oldItem.actualNum,
            accruedNum: oldItem.accruedNum,
            appid: '',
            executeTime: oldItem.useTime,
            headImageUrl: oldItem.officialInfo.headImg,
            id: oldIndex,
            officialName: oldItem.officialInfo.nickname,
            status: oldItem.status,
          };

          return item;
        }),
        pushTime: 0,
        status: oldList.length <= 0 ? 'success' : oldList[0].status,
        executeTime: Math.max(...oldList.map((item) => item.useTime)),
      });
    }

    const result: IResponse<IPage<IGetPushPlanRecordInfo>> = {
      ...restResData,
      data: {
        ...data,
        list,
      },
    };

    return result;
  }

  async getAccruedNum(data: IGetPushPlanAccruedNumInfoBody) {
    const res = await request.post('/api/mass/task/predict_people', data);
    return res.data;
  }

  async create(payload: IAddPushPlanBody) {
    const res = await request.post('/api/mass/task/insert', payload);
    return res.data;
  }

  async put(payload: IAddPushPlanBody & { id: number }) {
    const res = await request.post('/api/mass/task/update', payload);
    return res.data;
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

  async getDetail(planId: number) {
    const res = await request.get<IResponse<IPushPlanDetail>>(`/api/mass/task/get/${planId}`);
    return res.data;
  }

  async previewMessage(payload: IMassPushPreviewInfo) {
    const res = await request.post('/api/mass/preview', payload);
    return res.data;
  }
}
