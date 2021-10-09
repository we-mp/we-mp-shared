/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { IAuthAccount } from '@/subtree/shared/src/models/Auth';
import { AxiosResponse } from '@ice/runtime/node_modules/axios';
import type Union from './Union';

export default class {
  union: Union;

  async addAccount(payload: { name: string; appKey: string; appSecret: string; platformId: number }) {
    const res = await request.post('/api/cps_polymerization/conf', {
      ...payload,
    });
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async updateAccount(payload: Omit<IAuthAccount, 'platformName'>) {
    // TODO: 临时处理
    const id = payload.id - payload.platformId * 1000;
    const res = await request.put('/api/cps_polymerization/conf', {
      ...payload,
      id,
    });
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async deleteAccount(payload: { id: number; platformId: number }) {
    // TODO: 临时处理
    const id = payload.id - payload.platformId * 1000;
    const res = await request.delete(`/api/cps_polymerization/conf/${payload.platformId}/${id}`);
    return (res as unknown as AxiosResponse<IResponse<{}>>).data.data;
  }

  async searchAccountListByPlatformId(
    { current, pageSize }: { current: number; pageSize: number },
    { platformId }: { platformId: number },
  ) {
    type IItem = Omit<IAuthAccount, 'platformId' | 'platformName'>;
    const res = await request.get<IResponse<IPage<IItem>>>('/api/cps_polymerization/conf', {
      params: {
        pageSize,
        page: current - 1,
        platformId,
        // eslint-disable-next-line @iceworks/best-practices/no-secret-info
        open_secret: true,
      },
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

    // STEP: 获取平台列表
    const platformList = await this.union.getPlatformList({ current: 0, pageSize: 999 });

    // STEP: 生成数组
    const offset = page * pageSize;

    const platformAuthList = await Promise.all(
      platformList.list.map((item) => {
        return this.searchAccountListByPlatformId({ current: 0, pageSize: 999 }, { platformId: item.id });
      }),
    );
    platformAuthList.forEach((item, itemIdx) => {
      const platformInfo = platformList.list[itemIdx];
      item.list.forEach((childItem) => {
        result.list.push({
          ...childItem,
          id: platformInfo.id * 1000 + childItem.id,
          platformId: platformInfo.id,
          platformName: platformInfo.name,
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
