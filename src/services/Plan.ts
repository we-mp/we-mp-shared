import request from '@/libs/request';
import {
  IAddPushPlanBody,
  IGetPushPlanAccruedNumInfoBody,
  IGetPushPlanRecordInfo,
  IPushPlanDetail,
  IPushPlanItem,
} from '@/models/Plan';

export default class {
  async getList(page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IPage<IPushPlanItem>>>('/api/mass/task/list', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    return res.data;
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
    const res = await request.put('/api/mass/update', payload);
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

  async previewMessage(payload) {
    const res = await request.post('/api/mass/preview', payload);
    return res.data;
  }

  async getRecordList(page = 0, planId: number, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;

    const res = await request.get<IResponse<IGetPushPlanRecordInfo>>(`/api/mass/task/records/${planId}`, {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    return res.data;
  }
}
