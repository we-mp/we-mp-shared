/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { IAuthAccount } from '@/subtree/shared/src/models/Auth';
import { AxiosResponse } from '@ice/runtime/node_modules/axios';
import { IAddAccountPayload, IAddAccountPostBody, IAddAccountReply } from '@/interface';

export default class {
  async addAccount({ name, appKey, appSecret, platformId, extraConfig }: IAddAccountPayload) {
    let data: IAddAccountPostBody = {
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
        if (!appSecret || !extraConfig || !extraConfig.callbackSecret) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          platformId,
          appSecret,
          callbackSecret: extraConfig.callbackSecret,
        };

        break;

      case 3:
        if (!appKey || !extraConfig || !extraConfig.utmSource) {
          return Promise.reject(new Error('请填写完整信息'));
        }
        data = {
          name,
          platformId,
          appKey,
          utmSource: extraConfig.utmSource,
        };

        break;

      default:
        return Promise.reject(new Error('未传入正确平台id'));
    }

    const res = await request.post<IAddAccountPostBody, IAddAccountReply>('/api/cps_polymerization/conf', data);
    return (res as unknown as AxiosResponse<IAddAccountReply>).data.data;
  }

  async updateAccount(payload: Omit<IAuthAccount, 'platformName'>) {
    const id = payload.id - payload.platformId * 1000;
    const res = await request.put('/api/cps_polymerization/conf', {
      ...payload,
      id,
    });
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async deleteAccount(payload: { id: number; platformId: number }) {
    const id = payload.id - payload.platformId * 1000;
    const res = await request.delete(`/api/cps_polymerization/conf/${payload.platformId}/${id}`);
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async searchAccountListByPlatformId(
    { current, pageSize }: { current: number; pageSize: number },
    { platformId }: { platformId: number },
  ) {
    interface IItem {
      id: number;
      name: string;
      appKey: string;
      appSecret: string;
      platformId: number;
      platformName: string;
      utmSource: string;
      callbackSecret: string;
      code?: string;
      url?: string;
    }

    const res = await request.get<IResponse<IPage<IItem>>>('/api/cps_polymerization/conf', {
      params: {
        pageSize,
        page: current - 1,
        platformId,
        // eslint-disable-next-line @iceworks/best-practices/no-secret-info
        open_secret: true,
      },
    });

    // STEP: 临时去除code
    res.data.data.list = res.data.data.list.map(({ code, url, ...item }) => ({ ...item, callbackUrl: url }));

    return res.data.data;
  }

  async getPlatformList(pagination: { current?: number; pageSize?: number }) {
    const res = await request.get<IResponse<IPage<{ id: number; name: string }>>>('/api/cps_polymerization/platform', {
      params: { page: pagination.current ? pagination.current - 1 : 0, page_size: pagination.pageSize },
    });
    return res.data.data;
  }

  async searchAccountList({ current, pageSize }: { current: number; pageSize: number }) {
    const result: IPage<IAuthAccount> = {
      pageSize: 10,
      page: 0,
      list: [],
      total: 0,
      last: true,
    };
    const page = current - 1;

    // TODO: 让后端实现 STEP: 获取平台列表
    const platformList = await this.getPlatformList({ current: 0, pageSize: 999 });

    // STEP: 生成数组
    const offset = page * pageSize;

    const platformAuthList = await Promise.all(
      platformList.list.map((item) => {
        return this.searchAccountListByPlatformId({ current: 0, pageSize: 999 }, { platformId: item.id });
      }),
    );
    platformAuthList.forEach((item) => {
      item.list.forEach(({ id, name, appKey, appSecret, platformId, platformName, ...rest }) => {
        // STEP: 临时处理extraConfig
        let extraConfig: object | undefined = {};
        if (rest) {
          Object.keys(rest).forEach((key) => {
            if (rest[key] !== undefined && rest[key] !== '') {
              extraConfig![key] = rest[key];
            }
          });
        }
        if (Object.keys(extraConfig).length === 0) {
          extraConfig = undefined;
        }

        // STEP: 合并内容
        result.list.push({
          id: platformId * 1000 + id,
          platformId,
          platformName,
          appSecret,
          appKey,
          name,
          extraConfig,
        });
      });
    });

    result.total = platformAuthList.reduce((pre, cur) => pre + cur.total, 0);
    result.page = page;
    result.pageSize = pageSize;
    result.last = offset + result.list.length === result.total;

    return result;
  }
}
