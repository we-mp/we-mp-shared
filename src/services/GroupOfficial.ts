import request from '@/libs/request';
import { IGroupOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async getList() {
    const res = await request.get<IGroupOfficeAccountList>('/api/group_official/page?page=0&page_size=100');
    const result: IGroupOfficeAccountList = res.data;

    result.list.forEach((item, itemIdx) => {
      result.list[itemIdx].masterId = item.officialInfoList.find((childItem) => childItem.masterId > 0)?.masterId ?? -1;
    });

    return result;
  }
  async create(name: string) {
    const res = await request.post<IGroupOfficeAccountList>('/api/group_official/insert', {
      name,
    });
    return res.data;
  }

  async rename(id: number, name: string) {
    const res = await request.put<IGroupOfficeAccountList>('/api/group_official/update', {
      id,
      name,
    });
    return res.data;
  }

  async delete(id: number) {
    await request.delete<IGroupOfficeAccountList>(`/api/group_official/delete/${id}`);
  }

  async moveOut(groupId: number, officialIds: number[]) {
    await request.put<IGroupOfficeAccountList>('/api/group_official/delete_relation', {
      groupId,
      officialIds,
    });
  }

  async moveTo(groupId: number, officialIds: number[]) {
    await request.post<IGroupOfficeAccountList>('/api/group_official/insert_relation', {
      groupId,
      officialIds,
    });
  }
}
