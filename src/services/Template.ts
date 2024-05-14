import request from '@/libs/request';
import { ITemplateItem } from '../models/Template';

export default class {
  async getList(officialIds: number[]) {
    const res = await request.post<IResponse<IPage<ITemplateItem>>>('/api/template/page', {
      officialIds,
      page: 0,
      pageSize: 100,
    });
    return res.data;
  }
}
