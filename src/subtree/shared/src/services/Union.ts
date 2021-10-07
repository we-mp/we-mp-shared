/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { IReport, IUnionChannelItem, IUnionOrder, UnionTimeDimension } from '@/subtree/shared/src/models/Union';
import { AxiosResponse } from 'axios';
import { Dayjs } from 'dayjs';

export type IUpdateChannelData = IAddChannelData & {
  id: number;
};

interface IAddChannelData {
  accountId: number;
  platformId: number;
  name: string;
  key: string;
}

interface ITotalInfo {
  commission: number;
  orderNum: number;
  refundCommission: number;
  refundOrderNum: number;
  refundTurnover: number;
  totalCommission: number;
  totalOrderNum: number;
  totalTurnover: number;
  turnover: number;
}

type IGetReportRes = IPage<IReport> & {
  totalInfo: ITotalInfo;
};

export default class {
  async addChannel(payload: IAddChannelData) {
    const res = await request.post('/api/cps_polymerization/channel', { ...payload, confId: payload.accountId });
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async updateChannel(payload: IUpdateChannelData) {
    const res = await request.put('/api/cps_polymerization/channel', { ...payload, confId: payload.accountId });
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async deleteChannel(payload: { id: number; platformId: number }) {
    const res = await request.delete(`/api/cps_polymerization/channel/${payload.platformId}/${payload.id}`);
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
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
    const res = await request.post<
      {
        timeDimension: UnionTimeDimension;
        startTime: number;
        endTime: number;
        platformId?: number;
        channelId?: number;
        promotionId?: number;
        page?: number;
        pageSize?: number;
        groupBy?: number; //  暂时仅支持平台 1: 平台 0: 全部
      },
      IResponse<IGetReportRes>
    >('/api/cps_polymerization/data/report', {
      timeDimension,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      platformId: formData.platformId === -1 ? undefined : formData.platformId,
      channelId: formData.channelId === -1 ? undefined : formData.channelId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      page: (pagination?.current ?? 1) - 1,
      pageSize: pagination.pageSize,
      groupBy: formData.showTotal ? 1 : 0,
    });

    // STEP: 临时添加失效率
    (res as unknown as AxiosResponse<IResponse<IGetReportRes>>).data.data.list.forEach(
      ({ refundOrderNum, totalOrderNum }, itemIdx) => {
        const radio = (Number(refundOrderNum) / Number(totalOrderNum)) * 100;
        (res as unknown as AxiosResponse<IResponse<IGetReportRes>>).data.data.list[itemIdx].refundRadio = (
          Number.isNaN(radio) ? 0 : radio
        ).toFixed(2);
      },
    );

    return (res as unknown as AxiosResponse<IResponse<IGetReportRes>>).data.data;
  }

  async getPlatformList(pagination: { current?: number; pageSize?: number }) {
    const res = await request.get<IResponse<IPage<{ id: number; name: string }>>>('/api/cps_polymerization/platform', {
      params: { page: pagination.current ? pagination.current - 1 : 0, page_size: pagination.pageSize },
    });
    return res.data.data;
  }

  async getAdList(
    pagination: { current?: number; pageSize?: number },
    formData: { channelId: number; platformId: number },
  ) {
    const res = await request.get<
      IResponse<IPage<{ id: number; adzoneId: string; adzoneName: string; channelId: number }>>
    >('/api/cps_polymerization/promotion', {
      params: {
        channel_id: formData.channelId,
        platform_id: formData.platformId,
        page: pagination.current ? pagination.current - 1 : 0,
        page_size: pagination.pageSize,
      },
    });
    return res.data.data;
  }

  async getChannelList(pagination: { current?: number; pageSize?: number }, formData: { platformId: number }) {
    const { platformId } = formData;
    const res = await request.get<IResponse<IPage<IUnionChannelItem>>>('/api/cps_polymerization/channel', {
      params: {
        platform_id: platformId,
        page: pagination.current ? pagination.current - 1 : 0,
        page_size: pagination.pageSize,
      },
    });

    // TODO: 临时加上平台信息
    const platformList = await this.getPlatformList({ current: 0, pageSize: 999 });
    res.data.data.list = res.data.data.list.map((item) => {
      const platformInfo = platformList.list.find((childItem) => childItem.id === platformId);

      return { ...item, platformId: platformInfo?.id || -1, platformName: platformInfo?.name || '' };
    });

    // TODO: 平台名称

    return res.data.data;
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
    const res = await request.post<
      {
        pageSize: number;
        page: number;
        platformId?: number;
        channelId?: number;
        promotionId?: number;
        startTime: number;
        endTime: number;
        orderStatus?: number[] | [null]; // CANDO - -| [null]
        orderId?: string;
      },
      IResponse<IPage<IUnionOrder>>
    >('/api/cps_polymerization/order/detail', {
      pageSize,
      page: current - 1,
      platformId: formData.platformId,
      channelId: formData.channelId === -1 ? undefined : formData.channelId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      orderStatus: formData.orderStatus ? [formData.orderStatus] : [null],
      orderId: formData.orderId,
    });

    return (res as unknown as AxiosResponse<IResponse<IPage<IUnionOrder>>>).data.data;
  }
}
