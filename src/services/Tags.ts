import request from '@/libs/request';
import { ITagItem } from '../models/Tags';

export enum EGetFansTagListSortCode {
  FansNum = 1,
}

function getTagListSortCode(key: string, isAsc: boolean) {
  const baseCode = {
    fansNum: EGetFansTagListSortCode.FansNum,
  }[key];
  return baseCode ? baseCode + (isAsc ? 0 : 1) : 0;
}

export default class {
  async add(officialId: number, tagName: string) {
    const res = await request.post('/api/tag/insert', {
      officialId,
      name: tagName,
    });
    return res.data;
  }

  async update(id: number, officialAccountId: number, name: string) {
    const res = await request.put('/api/tag/update', {
      id,
      officialId: officialAccountId,
      newName: name,
    });
    return res.data;
  }

  async delete(id: number, officialAccountId: number) {
    const res = await request.put('/api/tag/delete', {
      id,
      officialId: officialAccountId,
    });
    return res.data;
  }

  async batchDelete(ids: number[], officialAccountId: number) {
    await Promise.all(
      ids.map((id) => {
        return request.put('/api/tag/delete', {
          id,
          officialId: officialAccountId,
        });
      }),
    );
  }

  async getList(
    officialAccountId: number,
    page = 0,
    extraOptions: { pageSize?: number; sort?: { [key: string]: 'asc' | 'desc' }; hasFansNum?: boolean } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const hasFansNum = extraOptions.hasFansNum ?? false;
    let sortCode = 0;
    if (extraOptions.sort) {
      const key = Object.keys(extraOptions.sort)[0];
      sortCode = getTagListSortCode(key, extraOptions.sort[key] === 'asc');
    }

    const res = await request.get<IResponse<IPage<ITagItem>>>('/api/tag/page', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
        official_id: officialAccountId,
        sort: sortCode,
        fans: hasFansNum,
      },
    });
    return res.data;
  }

  async getCommon(targetOfficialIds: number[]) {
    const res = await request.put<IResponse<{ list: string[] }>>('/api/tag/common', {
      officialIds: targetOfficialIds,
    });
    return res.data;
  }
}
