/* eslint-disable @typescript-eslint/indent */
import {
  IAddPushPlanBody,
  IAddPushPlanResData,
  IGetPushPlanAccruedNumInfo,
  IGetPushPlanAccruedNumInfoBody,
  IGetPushPlanRecordInfo,
  IPushPlanDetail,
  IPushPlanExecuteInfo,
  IPushPlanItemTypeWithAll,
  IPushPlanList,
} from '@/models/Plan';
import request from '@/libs/request';

// 1 创建时间升序 2创建时间降序 3 推送时间升序 4推送时间降序 5 状态升序 6 状态降序
const sortNameBaseNum: {
  [prop: string]: number;
} = {
  createTime: 1,
  pushTime: 3,
  status: 5,
  nextTime: 7,
};

const sortTypeAddNum = {
  asc: 0,
  desc: 1,
};

const filterType = {
  all: 0,
  regular: 1,
  loop: 2,
};

export default class {
  /** 获取推送计划列表 */
  async getList(
    page = 0,
    extraOptions: {
      pageSize?: number;
      sortName?: string;
      sortType?: 'asc' | 'desc';
      type?: IPushPlanItemTypeWithAll;
    } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const sortName = extraOptions.sortName ?? '';
    const sortType = extraOptions.sortType ?? 'asc';
    const type = extraOptions.type ?? 'all';
    const sortNum = sortNameBaseNum[sortName] + sortTypeAddNum[sortType];
    const res = await request.get<IResponse<IPushPlanList>>('/api/push_plan/find_page', {
      params: {
        page: nextPage,
        pageSize: nextPageSize,
        sort: sortName === '' ? 0 : sortNum,
        filter: filterType[type],
      },
    });
    return res.data;
  }

  async getRecordList(id = 0, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IPage<IGetPushPlanRecordInfo>>>('/api/push_plan/find_cron_records', {
      params: {
        id,
        page: nextPage,
        pageSize: nextPageSize,
      },
    });
    return res.data;
  }

  /** 获取预估人数 */
  async getAccruedNum(data: IGetPushPlanAccruedNumInfoBody) {
    const res = await request.post<IResponse<IGetPushPlanAccruedNumInfo>>('/api/push_plan/push_predict_people', data);

    return res.data;
  }

  /** 获取详细信息 */
  async getDetail(planId: number) {
    const res = await request.get<IResponse<IPushPlanDetail>>(`/api/push_plan/get/${planId}`);

    return res.data;
  }

  async create(payload: IAddPushPlanBody) {
    return (await request.post<IResponse<IAddPushPlanResData>>('/api/push_plan/insert', payload)).data;
  }

  async delete(planId: number) {
    return (await request.delete(`/api/push_plan/${planId}`)).data;
  }

  async put(
    payload: IAddPushPlanBody & {
      id: number;
    },
  ) {
    return (await request.put('/api/push_plan/update', payload)).data;
  }

  async pause(id: number) {
    return (await request.put('/api/push_plan/update_status', { id })).data;
  }

  async restart(id: number) {
    return (await request.put('/api/push_plan/update_status', { id })).data;
  }

  async previewMessage(id: number, messageList: Wechat.Message.IMessageItem[]) {
    return (await request.post('/api/push_plan/preview', { id, messageList })).data;
  }

  async getPreviewQrCode(id: number) {
    return (await request.get<IResponse<{ url: string; key: string }>>(`/api/push_plan/preview/qr_code/${id}`)).data;
  }

  async getPreviewStatus(id: number) {
    const { key } = await (await this.getPreviewQrCode(id)).data;
    return await this.getPreviewQrCodeResult(key);
  }

  async unbindPreviewStatus(key: string) {
    await request.put(`/api/push_plan/preview/unbind/${key}`);
  }

  async getPreviewQrCodeResult(key: string) {
    return (await request.get<IResponse<{ isSet: boolean }>>(`/api/push_plan/preview/check/${key}`)).data;
  }

  async getExecuteInfo(id: number) {
    const [executeInfoRes, PlanDetail] = await Promise.all([
      request.get<IResponse<IPushPlanExecuteInfo>>('/api/push_plan/execute_info', {
        params: {
          id,
        },
      }),
      this.getDetail(id),
    ]);

    const result: IResponse<IPushPlanExecuteInfo> = executeInfoRes.data;

    // STEP: 补全所有列表
    const oldList = result.data.officialInfoList;
    result.data.officialInfoList = [];
    PlanDetail.data.officialAccountList.forEach((item) => {
      const oldIdex = oldList.findIndex((childItem) => childItem.officialName === item.nickname);
      result.data.officialInfoList.push(
        oldIdex >= 0
          ? oldList[oldIdex]
          : {
              officialName: item.nickname,
              headImageUrl: item.headImg,
              actualNum: 0,
              executeTime: 0,
            },
      );
    });

    // STEP: 进度
    result.data.process = (result.data.actualNum / result.data.accruedNum) * 100;

    // STEP: 剩余时间
    const onePercentNeedTime = result.data.executeTime / result.data.process;
    const lastPercent = 100 - result.data.process;
    result.data.lastTime = lastPercent * onePercentNeedTime;

    // STEP: 状态
    result.data.status = PlanDetail.data.status;

    return result;
  }
}
