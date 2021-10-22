import request from '@/libs/request';
import officialPosition, { IOfficialAccountPosition } from '../libs/officialPosition';
import {
  IGroupOfficeAccountItem,
  IGroupOfficeAccountList,
  IOfficialRelationCheckResult,
} from '../models/OfficialAccount';

export default class {
  async getList({ hideEmptyGroup, hideFansNum }: { hideEmptyGroup?: boolean; hideFansNum?: boolean } = {}) {
    const res = await request.get<IResponse<IGroupOfficeAccountList>>(
      `/api/group_official/page?page=0&page_size=999&fans=${hideFansNum ?? false}`,
    );
    const result: IGroupOfficeAccountList = res.data.data;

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

    // STEP: 应用自定义排序

    let customResultList = await officialPosition.getCustomSortResult(result.list);

    // STEP: 按需删除数组
    if (hideEmptyGroup) {
      customResultList = customResultList.filter((item) => item.officialInfoList.length);
    }

    return {
      ...result,
      list: customResultList,
    };
  }

  async getGroupInfoById(id: number) {
    const res = await this.getList();
    const { list } = res;
    let result: IGroupOfficeAccountItem = {
      id: -1,
      masterId: -1,
      name: '',
      officialInfoList: [],
    };

    for (let i = 0; i < list.length; i += 1) {
      const item = list[i];

      if (item.officialInfoList.find((childItem) => childItem.id === id)) {
        result = item;
        break;
      }
    }

    return result;
  }

  async create(name: string) {
    const res = await request.post<IResponse<IGroupOfficeAccountList>>('/api/group_official/insert', {
      name,
    });
    return res.data;
  }

  async rename(id: number, name: string) {
    const res = await request.put<IResponse<IGroupOfficeAccountList>>('/api/group_official/update', {
      id,
      name,
    });
    return res.data;
  }

  async delete(id: number) {
    await request.delete<IResponse<IGroupOfficeAccountList>>(`/api/group_official/delete/${id}`);
  }

  async moveOut(groupId: number, officialIds: number[]) {
    await request.put<IResponse<IGroupOfficeAccountList>>('/api/group_official/delete_relation', {
      groupId,
      officialIds,
    });
  }

  async moveTo(groupId: number, targetId: number) {
    await request.put<IResponse<IGroupOfficeAccountList>>('/api/group_official/move', {
      groupId,
      targetId,
    });
  }

  async check(id: number) {
    return (await request.put<IResponse<IOfficialRelationCheckResult>>(`/api/official_account/relation/check/${id}`))
      .data;
  }

  async getGroupOfficialIds(officialId: number) {
    const res = await this.check(officialId);
    const { isMaster, slaveIds } = res.data;

    let officialIds: number[] = [officialId];

    if (isMaster) {
      officialIds = officialIds.concat(slaveIds);
    }

    return officialIds;
  }

  async savePositionConfig(list: IOfficialAccountPosition[]) {
    const res = await request.post('/api/group_official/position/save', {
      list,
    });
    return res.data;
  }

  async getPositionConfig() {
    const res = await request.get<IResponse<{ list: IOfficialAccountPosition[] }>>('/api/group_official/position/get');
    return res.data;
  }
}
