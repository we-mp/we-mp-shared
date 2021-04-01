/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { IOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async sync(targetOfficialIds: number[]) {
    const res = await request.put('/api/mini_program/sync', {
      targetOfficialIds,
    });
    return res.data;
  }

  async syncAll() {
    const list = await request.get<IResponse<IOfficeAccountList>>('/api/official_account/find?page=0&page_size=100');

    const targetOfficialIds = list.data.data.list.map((item) => item.id);

    const res = await request.put('/api/mini_program/sync', {
      targetOfficialIds,
    });
    return res.data;
  }
}
