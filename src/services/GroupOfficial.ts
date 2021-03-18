import request from '@/libs/request';
import { IOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async getList() {
    const res = await request.get<IOfficeAccountList>('/api/group_official/page?page=0&page_size=100');
    return res.data;
  }
}
