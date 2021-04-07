import request from '@/libs/request';
import { IFansItem } from '../models/Fans';

export enum EGetFansListSearchCode {
  ID = 1,
  OpenId = 3,
  Nickname = 4,
  Sex = 5,
  City = 6,
  Province = 7,
  Country = 8,
}

export enum EGetFansListSortCode {
  ID = 1,
  Subscribe,
  Openid,
  Nickname,
  Sex,
  City,
  Province,
  Country,
  HeadImgUrl,
  SubscribeTime,
  Unionid,
  Remark,
  GroupID,
  TagIdList,
  SubscribeScene,
  QrScene,
  QrSceneStr,
  LastTime,
  State,
}

export type IGetFansListSearchInfos = Array<{ msg: string; code: EGetFansListSearchCode }>;

const sortKeyToSortCode = (sortKey: string) => {
  return {
    lastTime: EGetFansListSortCode.LastTime,
    subscribeTime: EGetFansListSortCode.SubscribeTime,
  }[sortKey];
};

export default class {
  async syncFans(officialIds: number[]) {
    const res = await request.post('/api/fans/sync_by_official', {
      officialIds,
    });
    return res.data;
  }

  async getList(
    officialId: number,
    page = 0,
    {
      pageSize,
      searchInfos,
      sort,
      ...extraOptions
    }: {
      pageSize?: number;
      searchInfos?: IGetFansListSearchInfos;
      sortCode?: EGetFansListSortCode;
      isAsc?: boolean;
      sort?: { [key: string]: 'asc' | 'desc' };
    } = {},
  ) {
    let sortCode = extraOptions.sortCode ?? EGetFansListSortCode.SubscribeTime;
    let isAsc = extraOptions.isAsc ?? false;

    if (sort) {
      const key = Object.keys(sort)[0];
      isAsc = sort[key] === 'asc';
      sortCode = sortKeyToSortCode(key) ?? sortCode;
    }

    const res = await request.post<IResponse<IFansItem>>('/api/fans/page', {
      page,
      pageSize: pageSize ?? 10,
      officialId,
      searchInfos,
      sortCode,
      isAsc,
    });
    return res.data;
  }

  async addTag(officialId: number, targetId: number, tagIds: number[]) {
    const res = await request.post('/api/fans/batch/add_tag', {
      officialId,
      targetIds: [targetId],
      tagIds,
    });
    return res.data;
  }

  async batchAddTag(officialId: number, targetIds: number[], tagIds: number[]) {
    const res = await request.post('/api/fans/batch/add_tag', {
      officialId,
      targetIds,
      tagIds,
    });
    return res.data;
  }

  async deleteTag(officialId: number, targetId: number, tagIds: number[]) {
    const res = await request.put('/api/fans/batch/delete_tag', {
      officialId,
      targetIds: [targetId],
      tagIds,
    });
    return res.data;
  }

  async batchDeleteTag(officialId: number, targetIds: number[], tagIds: number[]) {
    const res = await request.put('/api/fans/batch/delete_tag', {
      officialId,
      targetIds,
      tagIds,
    });
    return res.data;
  }

  async updateTag(
    officialId: number,
    infoList: Array<{
      newTagId: number[];
      oldTagId: number[];
      fansId: number;
    }>,
  ) {
    const res = await request.put('/api/fans/batch/update_tag', {
      officialId,
      infoList,
    });
    return res.data;
  }
}
