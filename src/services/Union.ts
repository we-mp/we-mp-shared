/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IReport,
  IUnionChannelItem,
  IUnionOrder,
  UnionTimeDimension,
  IReportTotalInfo,
  IAddChannelData,
  IUpdateChannelData,
  IUnionAddItem,
  IUpdateAddData,
} from '../models/Union';
import { Dayjs } from 'dayjs';

type IGetReportRes = IPage<IReport> & {
  totalInfo: IReportTotalInfo;
};

export default class {
  async addChannel(payload: IAddChannelData) {
    const data: Omit<IAddChannelData, 'accountId'> & {
      confId: number;
    } = { ...payload, confId: payload.accountId };
    const res = await request.post<IResponse<{}>>('/api/cps_polymerization/channel', data);
    return res.data.data;
  }

  async updateChannel(payload: IUpdateChannelData) {
    const data: Omit<IAddChannelData, 'accountId'> & {
      confId: number;
      id: number;
    } = { ...payload, confId: payload.accountId };
    const res = await request.put<IResponse<{}>>('/api/cps_polymerization/channel', data);
    return res.data.data;
  }

  async deleteChannel(payload: { id: number; platformId: number }) {
    const res = await request.delete<IResponse<{}>>(
      `/api/cps_polymerization/channel/${payload.platformId}/${payload.id}`,
    );
    return res.data.data;
  }

  async getReport(
    pagination: IPaginatedParams,
    formData: {
      timeDimension?: UnionTimeDimension;
      timeRange: [Dayjs, Dayjs];
      platformId?: number;
      channelId?: number;
      adId?: number;
      showTotal?: boolean;
    },
  ) {
    const timeDimension = formData.timeDimension || UnionTimeDimension.DAY;
    const data: {
      timeDimension: UnionTimeDimension;
      startTime: number;
      endTime: number;
      platformId?: number;
      channelId?: number;
      promotionId?: number;
      page?: number;
      pageSize?: number;
      groupBy?: number; //  暂时仅支持平台 1: 平台 0: 全部
    } = {
      timeDimension,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      platformId: formData.platformId === -1 ? undefined : formData.platformId,
      channelId: formData.channelId === -1 ? undefined : formData.channelId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      page: (pagination?.current ?? 1) - 1,
      pageSize: pagination.pageSize,
      groupBy: formData.showTotal ?? true ? 1 : 0,
    };
    const res = await request.post<IResponse<IGetReportRes>>('/api/cps_polymerization/data/report', data);

    return res.data.data;
  }

  async getPlatformList(pagination: { current?: number; pageSize?: number }) {
    const res = await request.get<IResponse<IPage<{ id: number; name: string }>>>('/api/cps_polymerization/platform', {
      params: { page: pagination.current ? pagination.current - 1 : 0, page_size: pagination.pageSize },
    });
    return res.data.data;
  }

  async updateAd(payload: IUpdateAddData) {
    const data: {
      id: number;
      channelId: number;
      adzoneId: string;
      adzoneName: string;
      platformId: number;
    } = { ...payload, adzoneName: payload.name, adzoneId: payload.originId };
    const res = await request.put<IResponse<{}>>('/api/cps_polymerization/promotion', data);
    return res.data.data;
  }

  async getAdList(
    pagination: { current?: number; pageSize?: number },
    formData: { channelId: number; platformId: number },
  ) {
    const res = await request.get<
      IResponse<
        IPage<{
          adzoneId: string;
          adzoneName: string;
          channelId: number;
          channelName: string;
          confId: number;
          confName: string;
          id: number;
          platformId: number;
          platformName: string;
        }>
      >
    >('/api/cps_polymerization/promotion', {
      params: {
        platform_id: formData.platformId === -1 ? 0 : formData.platformId,
        channel_id: formData.channelId === -1 ? 0 : formData.channelId,
        page: pagination.current ? pagination.current - 1 : 0,
        page_size: pagination.pageSize,
      },
    });

    const result: IPage<IUnionAddItem> = {
      ...res.data.data,
      list: res.data.data.list.map((item) => ({
        ...item,
        originId: item.adzoneId,
        name: item.adzoneName,
        accountId: item.confId,
        accountName: item.confName,
      })),
    };
    return result;
  }

  async getChannelList(
    pagination: { current?: number; pageSize?: number },
    formData: { platformId: number; accountId?: number },
  ): Promise<IPage<IUnionChannelItem>> {
    const { platformId, accountId } = formData;
    const currentAccountId = accountId ? accountId - platformId * 1000 : undefined;

    const res = await request.get<
      IResponse<
        IPage<
          Omit<IUnionChannelItem, 'accountId' | 'accountName'> & {
            confId: number;
            confName: string;
          }
        >
      >
    >('/api/cps_polymerization/channel', {
      params: {
        platform_id: platformId,
        conf_id: currentAccountId,
        page: pagination.current ? pagination.current - 1 : 0,
        page_size: pagination.pageSize,
      },
    });

    const result: IPage<IUnionChannelItem> = {
      ...res.data.data,
      list: res.data.data.list.map((item) => ({ ...item, accountId: item.confId, accountName: item.confName })),
    };

    return result;
  }

  async searchOrderList(
    { current, pageSize }: IPaginatedParams,
    formData: {
      platformId: number;
      adId?: number;
      channelId?: number;
      timeRange: [Dayjs, Dayjs];
      orderStatus?: number;
      orderId?: string;
    },
  ) {
    const data: {
      pageSize: number;
      page: number;
      platformId?: number;
      channelId?: number;
      promotionId?: number;
      startTime: number;
      endTime: number;
      orderStatus?: number[] | [null]; // CANDO - -| [null]
      orderId?: string;
    } = {
      pageSize,
      page: current - 1,
      platformId: formData.platformId,
      channelId: formData.channelId === -1 ? undefined : formData.channelId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      orderStatus: formData.orderStatus ? [formData.orderStatus] : [null],
      orderId: formData.orderId,
    };
    const res = await request.post<IResponse<IPage<IUnionOrder>>>('/api/cps_polymerization/order/detail', data);

    return res.data.data;
  }
}
