import request from '@/libs/request';
import { IFansItem } from '../models/Fans';

export default class {
  async syncFans(officialIds: number[]) {
    const res = await request.post('/api/fans/sync_by_official', {
      officialIds,
    });
    return res.data;
  }

  async getList(officialId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.post<IResponse<IFansItem>>('/api/fans/page', {
      page: nextPage,
      pageSize: nextPageSize,
      officialId,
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
