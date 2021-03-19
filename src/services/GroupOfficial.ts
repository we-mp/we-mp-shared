import request from '@/libs/request';
import { IGroupOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async getList({ hideEmptyGroup }: { hideEmptyGroup?: boolean } = {}) {
    const res = await request.get<IGroupOfficeAccountList>('/api/group_official/page?page=0&page_size=100');
    const result: IGroupOfficeAccountList = res.data;

    // STEP: 按需删除数组
    if (hideEmptyGroup) {
      result.list.forEach((item) => {
        if (!item.officialInfoList.length) {
          result.list.splice(
            result.list.findIndex((childItem) => childItem.id === item.id),
            1,
          );
        }
      });
    }

    // 临时兼容影子组
    // STEP: 找出组里面的masterId
    // STEP: 将组的主号，放在最前面
    result.list.forEach((item, itemIdx) => {
      const masterIdx = item.officialInfoList.findIndex((childItem) => childItem.isMaster);

      result.list[itemIdx].masterId = -1;
      if (masterIdx > -1) {
        const masterItem = item.officialInfoList[masterIdx];

        result.list[itemIdx].masterId = masterItem.id;
        result.list[itemIdx].officialInfoList.splice(masterIdx, 1);
        result.list[itemIdx].officialInfoList = [masterItem, ...result.list[itemIdx].officialInfoList];
      }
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

  async moveTo(groupId: number, targetId: number) {
    await request.put<IGroupOfficeAccountList>('/api/group_official/move', {
      groupId,
      targetId,
    });
  }
}
