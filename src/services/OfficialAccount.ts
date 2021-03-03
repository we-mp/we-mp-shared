import request from '@/libs/request';
import { IOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async getList() {
    const res = await request.get<IOfficeAccountList>('/api/official_account/find');
    return res.data;
  }
}
