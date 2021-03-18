import request from '@/libs/request';
import { IGroupOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async getList() {
    const res = await request.get<IGroupOfficeAccountList>('/api/group_official/page?page=0&page_size=100');
    return res.data;
  }
  async create(name: string) {
    const res = await request.post<IGroupOfficeAccountList>('/api/group_official/insert', {
      name,
    });
    return res.data;
  }
}
