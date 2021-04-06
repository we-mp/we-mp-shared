import request from '@/libs/request';
import { IFansItem, IFansTagItem } from '../models/Fans';

export default class {
  async getTagList(officialAccountId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IFansTagItem[]>>('/api/tag/page', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
        official_id: officialAccountId,
      },
    });
    return res.data;
  }

  async putTag(id: number, officialAccountId: number, name: string) {
    const res = await request.put('/api/tag/update', {
      id,
      officialId: officialAccountId,
      newName: name,
    });
    return res.data;
  }

  async deleteTag(id: number, officialAccountId: number) {
    const res = await request.delete('/api/tag/delete', {
      data: {
        id,
        officialId: officialAccountId,
      },
    });
    return res.data;
  }

  async getList(officialAccountId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IFansItem>>('/api/fans/page', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
        official_id: officialAccountId,
      },
    });
    return res.data;
  }
}
