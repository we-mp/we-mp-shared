/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import {
  IGroupOfficeAccountItem,
  IOfficeAccountItem,
  IOfficeAccountList,
  IOfficeAccountUpdateTimeList,
  IOfficialAccountCommonMiniProgramItem,
} from '../models/OfficialAccount';

class OfficialAccount {
  async getList() {
    const res = await request.get<IResponse<IOfficeAccountList>>('/api/official_account/find?page=0&page_size=999');
    return res.data;
  }

  async getSubscribeUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/subscription/find_by_official', {
      ids,
    });
    return res.data;
  }

  async getMenuUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/menu/find_by_official', {
      ids,
    });
    return res.data;
  }

  async getKeywordUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/keyword/find_by_official', {
      ids,
    });
    return res.data;
  }

  async getOwnMiniProgram(officialId: number) {
    const res = await request.post<IResponse<IOfficialAccountCommonMiniProgramItem[]>>('/api/mini_program/common', {
      targetOfficialIds: [officialId],
    });
    return res.data;
  }

  async getCommonMiniProgram(targetOfficialAccountIds: number[]) {
    const res = await request.post<IResponse<IOfficialAccountCommonMiniProgramItem[]>>('/api/mini_program/common', {
      targetOfficialIds: targetOfficialAccountIds,
    });
    return res.data;
  }

  async delete(id: number) {
    return (await request.post(`/api/official_account/delete/${id}`)).data;
  }

  async sync(id: number) {
    const res = await request.post('/api/official_account/sync/info', {
      id,
    });
    return res.data;
  }

  async getSubscribeOfficialList() {
    const res = await request.get<IResponse<{ list: IOfficeAccountItem[] }>>('/api/official_account/subscribe/list');
    const result: IPage<IGroupOfficeAccountItem> = {
      page: 0,
      pageSize: 100,
      last: true,
      total: 1,
      list: [
        {
          id: 0,
          name: '所有',
          officialInfoList: res.data.data.list,
          masterId: 0,
        },
      ],
    };

    return result;
  }

  async getSortPosition(type: string) {
    const res = await request.get<
      IResponse<{
        type: string;
        position: number[];
      }>
    >('/api/official_account/position', {
      params: {
        type,
      },
    });
    return res.data;
  }

  async saveSortPosition(type: string, position: number[]) {
    const res = await request.post('/api/official_account/position', {
      type,
      position,
    });
    return res.data;
  }

  async clearQuota(id: number) {
    const res = await request.post('/api/official_account/clear_quota', {
      id,
    });
    return res.data;
  }
}

export default OfficialAccount;

export const OfficialAccountService = new OfficialAccount();
