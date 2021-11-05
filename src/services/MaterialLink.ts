import request from '@/libs/request';
import { IMaterialLinkListResData } from '../models/MaterialLink';

export default class {
  async getList(
    page = 0,
    extraOptions: {
      pageSize?: number;
    } = {},
  ) {
    const pageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IMaterialLinkListResData>('/api/link/page', {
      params: {
        page,
        pageSize,
      },
    });

    return res.data;
  }

  async add(payload: { name: string; linkUrl: string; sendUrl: string }) {
    const res = await request.post('/api/link/insert', payload);

    return res.data;
  }
}
