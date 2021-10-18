import request from '@/libs/request';
import { ITemplateItem } from '../models/Template';

export default class {
  async getList(officialId: number) {
    const res = await request.get<IResponse<IPage<ITemplateItem>>>('/api/template/page', {
      params: {
        official_id: officialId,
        page: 0,
        page_size: 100,
      },
    });
    return res.data;
  }
}
