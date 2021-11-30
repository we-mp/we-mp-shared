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

function getRequestParams(params: { [props: string]: any }) {
  const result: { [props: string]: any } = {};
  Object.keys(params).forEach((key) => {
    if (params[key]) {
      result[key] = params[key];
    }
  });
  return result;
}

export default class {
  async add(officialId: number, tagName: string, roleType?: string) {
    const res = await request.post(
      '/api/tag/insert',
      getRequestParams({
        officialId,
        name: tagName,
        type: roleType,
      }),
    );
    return res.data;
  }

  async update(id: number, officialAccountId: number, name: string, roleType?: string) {
    const res = await request.put(
      '/api/tag/update',
      getRequestParams({
        id,
        officialId: officialAccountId,
        newName: name,
        type: roleType,
      }),
    );
    return res.data;
  }

  async delete(id: number, officialAccountId: number, roleType?: string) {
    const res = await request.put(
      '/api/tag/delete',
      getRequestParams({
        id,
        officialId: officialAccountId,
        type: roleType,
      }),
    );
    return res.data;
  }

  async batchDelete(ids: number[], officialAccountId: number, roleType?: string) {
    await Promise.all(
      ids.map((id) => {
        return request.put(
          '/api/tag/delete',
          getRequestParams({
            id,
            officialId: officialAccountId,
            type: roleType,
          }),
        );
      }),
    );
  }

  async getList(
    officialAccountId: number,
    page = 0,
    extraOptions: {
      pageSize?: number;
      sort?: { [key: string]: 'asc' | 'desc' };
      hasFansNum?: boolean;
      roleType?: string;
    } = {},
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
      params: getRequestParams({
        page: nextPage,
        page_size: nextPageSize,
        official_id: officialAccountId,
        sort: sortCode,
        fans: hasFansNum,
        type: extraOptions.roleType,
      }),
    });
    return res.data;
  }

  async getCommon(targetOfficialIds: number[], roleType?: string) {
    const res = await request.put<IResponse<{ list: string[] }>>(
      '/api/tag/common',
      getRequestParams({
        officialIds: targetOfficialIds,
        type: roleType,
      }),
    );
    return res.data;
  }
}
