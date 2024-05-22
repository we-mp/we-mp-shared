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
  IUnionAdItem,
  IUnionAccountItem,
  UnionModel,
} from '../models/Union';
import dayjs, { Dayjs } from 'dayjs';
import { IUnionAddAccountData, IUnionAddAccountPayload, IUnionAddAccountReply } from '@/interface';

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
    const res = await request.post<IResponse<{}>>('/api/cps_polymerization/channel', data);
    return res.data.data;
  }

  async deleteChannel(payload: { id: number; platformId: number }) {
    const res = await request.post<IResponse<{}>>(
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
      accountId?: number;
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
      cpsConfId?: number;
      promotionId?: number;
      page?: number;
      pageSize?: number;
      groupBy?: number; //  暂时仅支持平台 1: 平台 0: 全部
    } = {
      timeDimension,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      platformId: formData.platformId === -1 ? undefined : formData.platformId,
      cpsConfId: formData.accountId === -1 ? undefined : formData.accountId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      page: (pagination?.current ?? 1) - 1,
      pageSize: pagination.pageSize,
      groupBy: formData.showTotal ?? true ? 1 : 0,
    };
    const res = await request.post<IResponse<IGetReportRes>>('/api/cps_polymerization/data/report', data);

    return res.data.data;
  }

  /**
   *
   * @param pagination
   * @param formData
   * @returns
   *
   * NOTICE
   * - 暂时不支持分页
   */
  async getIncomeReport(
    pagination: IPaginatedParams,
    formData: {
      timeRange: [Dayjs, Dayjs];
    },
  ) {
    interface IPlatformData {
      cpToPrevDyOutputValueRatio: number;
      cpToPrevPaymentCommission: number;
      cpToPrevPaymentOrderNum: number;
      outputValue: number;
      paymentCommission: number;
      paymentOrderNum: number;
    }
    const res = await request.get<{
      data: {
        list: Array<{
          date: string;
          fansNum: number;
          remark: string;
          ele: IPlatformData;
          mt: IPlatformData;
          mtAlliance: IPlatformData;
          total: IPlatformData;
        }>;
      };
    }>('/api/cps_polymerization/income_data', {
      params: {
        start_time: +formData.timeRange[0],
        end_time: +formData.timeRange[1],
      },
    });
    const { data } = res.data;

    const result: IPage<UnionModel.IncomeReportItem> = {
      total: data.list.length,
      pageSize: 999,
      page: 0,
      last: true,
      list: data.list.map((item) => {
        const newItem: UnionModel.IncomeReportItem = {
          id: +dayjs(item.date),
          date: +dayjs(item.date),
          fansNum: item.fansNum,
          eleCommission: item.ele.paymentCommission.toFixed(2),
          eleCommissionPercentage: item.ele.paymentCommission / item.total.paymentCommission,
          eleCommissionCpPrevDay: item.ele.cpToPrevPaymentCommission,
          mtUnionCommission: item.mtAlliance.paymentCommission.toFixed(2),
          mtUnionCommissionPercentage: item.mtAlliance.paymentCommission / item.total.paymentCommission,
          mtUnionCommissionCpPrevDay: item.mt.cpToPrevPaymentCommission,
          mtDistCommission: item.mt.paymentCommission.toFixed(2),
          mtDistCommissionPercentage: item.mt.paymentCommission / item.total.paymentCommission,
          mtDistCommissionCpPrevDay: item.mtAlliance.cpToPrevPaymentCommission,
          totalCommission: item.total.paymentCommission.toFixed(2),
          commissionCpPreDay: item.total.cpToPrevPaymentCommission,
          outputValue: item.total.outputValue,
          outputValueCpPreDay: item.total.cpToPrevDyOutputValueRatio,
          remark: item.remark,
        };

        return newItem;
      }),
    };

    return result;
  }

  async updateIncomeReportRemark(data: { date: number; remark: string }) {
    const res = await request.post('/api/cps_polymerization/income_data', data);
    return res.data;
  }

  async getPlatformList({ current, pageSize }: IPaginatedParams) {
    const res = await request.get<IResponse<IPage<{ id: number; name: string }>>>('/api/cps_polymerization/platform', {
      params: { page: current ? current - 1 : 0, page_size: pageSize },
    });
    return res.data.data;
  }

  async addAccount({ name, appKey, appSecret, platformId, extraConfig }: IUnionAddAccountPayload) {
    let data: IUnionAddAccountData = {
      name: '',
      platformId: 1,
      appKey: '',
      appSecret: '',
    };

    switch (platformId) {
      case 1:
        if (!appKey || !appSecret) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          platformId,
          appSecret,
          appKey,
        };
        break;

      case 2:
        if (!appSecret || !appKey) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          platformId,
          appSecret,
          appKey,
        };

        break;

      case 3:
        if (!appKey || !extraConfig?.utmSource) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          platformId,
          appKey,
          utmSource: extraConfig.utmSource,
        };

        break;

      case 4:
        if (!appSecret) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          appSecret,
          platformId,
          extra: JSON.stringify(extraConfig),
          cookie2: extraConfig?.cookie2 ?? '',
        };

        break;

      default:
        return Promise.reject(new Error('未传入正确平台id'));
    }

    const res = await request.post<IUnionAddAccountReply>('/api/cps_polymerization/conf/create', data);
    return res.data.data;
  }

  async updateAccount(payload: Omit<IUnionAccountItem, 'platformName' | 'adNum' | 'overdue' | 'overdueDescription'>) {
    const data: {
      id: number;
      name: string;
      appKey: string;
      appSecret: string;
      platformId: number;
      utmSource: string;
      callbackSecret: string;
      cookie2: string;
      extra: string;
    } = {
      ...payload,
      cookie2: payload.extraConfig?.cookie2,
      utmSource: payload.extraConfig?.utmSource,
      callbackSecret: payload.extraConfig?.callbackSecret,
      extra: JSON.stringify(payload.extraConfig),
    };
    const res = await request.post<IResponse<{}>>('/api/cps_polymerization/conf', data);
    return res.data.data;
  }

  async deleteAccount(id: number) {
    const res = await request.post<IResponse<{}>>(`/api/cps_polymerization/conf/delete/${id}`);
    return res.data.data;
  }

  async getAccountList({ current, pageSize }: IPaginatedParams, { platformId = 0 }: { platformId?: number } = {}) {
    interface IItem {
      id: number;
      name: string;
      appKey: string;
      appSecret: string;
      platformId: number;
      platformName: string;
      utmSource: string;
      callbackSecret: string;
      code: string;
      cookie2: string;
      url: string;
      promotionNum: number;
      overdue: boolean;
      overdueDescription: string;
      enable: boolean;
    }

    const res = await request.get<IResponse<IPage<IItem>>>('/api/cps_polymerization/conf', {
      params: {
        page_size: pageSize,
        page: current - 1,
        platform_id: Math.max(platformId, 0),
        // eslint-disable-next-line @iceworks/best-practices/no-secret-info
        open_secret: true,
      },
    });

    const result: IPage<IUnionAccountItem> = {
      ...res.data.data,
      list: res.data.data.list.map(
        ({
          id,
          name,
          appKey,
          appSecret,
          platformId: platformIdResult,
          platformName,
          promotionNum: adNum,
          code,
          overdue,
          overdueDescription,
          enable,
          ...rest
        }) => {
          // STEP: 临时处理extraConfig
          let extraConfig: object | undefined = {};
          if (rest) {
            Object.keys(rest).forEach((key) => {
              if (rest[key] !== undefined && rest[key] !== '') {
                // url => callbackUrl
                if (key === 'url') {
                  extraConfig!['callbackUrl'] = rest[key];
                } else if (key === 'extra') {
                  extraConfig = {
                    ...JSON.parse(rest[key]),
                  };
                } else if (key === 'cookie2') {
                  extraConfig = {
                    ...extraConfig,
                    cookie2: rest[key],
                  };
                } else {
                  extraConfig![key] = rest[key];
                }
              }
            });
          }
          if (Object.keys(extraConfig).length === 0) {
            extraConfig = undefined;
          }

          // STEP: 合并内容
          return {
            id,
            platformId: platformIdResult,
            platformName,
            appSecret,
            appKey,
            name,
            adNum,
            overdue,
            overdueDescription,
            extraConfig,
            enable,
          };
        },
      ),
    };
    return result;
  }

  async updateAd({ id, alias }: { id: number; alias: string }) {
    const data: {
      id: number;
      alias: string;
    } = { id, alias };
    const res = await request.post<IResponse<{}>>('/api/cps_polymerization/promotion', data);
    return res.data.data;
  }

  async getAdList({ current, pageSize }: IPaginatedParams, formData: { platformId: number; accountId?: number }) {
    const res = await request.get<
      IResponse<
        IPage<{
          adzoneId: string;
          adzoneName: string;
          channelId: number;
          channelName: string;
          cpsConfId: number;
          cpsConfName: string;
          id: number;
          platformId: number;
          platformName: string;
          alias: string;
        }>
      >
    >('/api/cps_polymerization/promotion', {
      params: {
        platform_id: formData.platformId === -1 ? 0 : formData.platformId,
        cps_conf_id: formData.accountId === -1 ? 0 : formData.accountId,
        page: current ? current - 1 : 0,
        page_size: pageSize,
      },
    });

    const result: IPage<IUnionAdItem> = {
      ...res.data.data,
      list: res.data.data.list.map((item) => ({
        ...item,
        originId: item.adzoneId,
        name: item.adzoneName,
        accountId: item.cpsConfId,
        accountName: item.cpsConfName,
      })),
    };
    return result;
  }

  async getChannelList(
    { current, pageSize }: IPaginatedParams,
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
        page: current ? current - 1 : 0,
        page_size: pageSize,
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
      accountId?: number;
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
      cpsConfId?: number;
    } = {
      pageSize,
      page: current - 1,
      platformId: formData.platformId,
      channelId: formData.channelId === -1 ? undefined : formData.channelId,
      promotionId: formData.adId === -1 ? undefined : formData.adId,
      cpsConfId: formData.accountId === -1 ? undefined : formData.accountId,
      startTime: +formData.timeRange[0],
      endTime: +formData.timeRange[1],
      orderStatus: formData.orderStatus ? [formData.orderStatus] : [null],
      orderId: formData.orderId,
    };
    const res = await request.post<IResponse<IPage<IUnionOrder>>>('/api/cps_polymerization/order/detail', data);

    return res.data.data;
  }

  async getInviteIdBySID(SID: string) {
    const res = await request.get<IResponse<{ inviteId: string }>>(
      'https://service-kmbselcw-1253987267.gz.apigw.tencentcs.com/release/',
      {
        params: {
          SID,
        },
      },
    );
    return res.data;
  }

  async putAccountStatus(id: number) {
    const res = await request.post('/api/cps_polymerization/switch/conf', {
      id,
    });
    return res.data;
  }
}
