import services from '@/services';
import { IGroupOfficeAccountItem, IOfficeAccountItem } from '../models/OfficialAccount';
import catchAndShowError from './catchAndShowError';

export interface IOfficialAccountPosition {
  id: number;
  list: number[];
}

const key = 'officialPositionConfig';

class OfficialPosition {
  async getCustomSortResult(list: IGroupOfficeAccountItem[]) {
    let result: IGroupOfficeAccountItem[] = JSON.parse(JSON.stringify(list));

    // STEP: 获取配置表
    let configs = await this.getPositionConfig();

    // STEP: 没有config => 创建
    if (!configs) {
      this.createConfig(list);
    }

    // STEP: 获取配置表
    configs = this.getCurrentConfig;
    if (!configs) {
      return list;
    }

    // STEP: 同步配置表 当分组变换的时候
    this.syncConfig(list);

    // STEP: 获取配置表
    configs = this.getCurrentConfig;
    if (!configs) {
      return list;
    }

    const configList: IOfficialAccountPosition[] = JSON.parse(configs);

    result = configList.map((item) => {
      const currentItem = list.find((listItem) => listItem.id === item.id) as IGroupOfficeAccountItem;
      if (!currentItem) return currentItem;

      // 根据配置修改位置
      let officialInfoList: IOfficeAccountItem[] = [];

      // 存在主号
      const masterIdx = currentItem.officialInfoList.findIndex((officialItem) => officialItem.isMaster);
      if (masterIdx >= 0) {
        officialInfoList.unshift(currentItem.officialInfoList.splice(masterIdx, 1)[0]);
      }

      // 遍历配置表
      item.list.forEach((configItem) => {
        const idx = currentItem.officialInfoList.findIndex((officialItem) => officialItem.id === configItem);
        if (idx < 0) return;
        officialInfoList.push(currentItem.officialInfoList.splice(idx, 1)[0]);
      });

      officialInfoList = officialInfoList.concat(currentItem.officialInfoList);

      return {
        ...currentItem,
        officialInfoList,
      };
    });

    return result;
  }

  updateGroupPosition(currentIdx: number, targetIdx: number) {
    const configs = this.getCurrentConfig;
    if (!configs) return;

    const configList: IOfficialAccountPosition[] = JSON.parse(configs);
    const tempConfig = configList[currentIdx];
    configList[currentIdx] = configList[targetIdx];
    configList[targetIdx] = tempConfig;

    this.setCurrentConfig(configList);
  }

  updatePosition({ currentId, targetId, isLeft }: { currentId: number; targetId: number; isLeft: boolean }) {
    const configs = this.getCurrentConfig;
    if (!configs) return;
    const configList: IOfficialAccountPosition[] = JSON.parse(configs);

    // 删除原来的位置信息
    const [currentGroupIdx, currentIdx] = this.findOfficialIdx(currentId);
    configList[currentGroupIdx].list.splice(currentIdx, 1);

    // 填补目标位置信息
    const [targetGroupIdx, targetIdx] = this.findOfficialIdx(targetId);
    const tempList = JSON.parse(JSON.stringify(configList[targetGroupIdx])).list;
    const temp = tempList.splice(0, isLeft ? targetIdx : targetIdx + 1);
    temp.push(currentId);
    configList[targetGroupIdx].list = temp.concat(tempList);

    this.setCurrentConfig(configList);
  }

  private get getCurrentConfig() {
    return localStorage.getItem(key);
  }

  private setCurrentConfig(configList: IOfficialAccountPosition[], extraOptions: { needSave?: boolean } = {}) {
    const needSave = extraOptions.needSave ?? true;
    localStorage.setItem(key, JSON.stringify(configList));

    if (!needSave) return;
    this.savePositionConfig(configList);
  }

  private async getPositionConfig() {
    try {
      const { data: result } = await services.groupOfficial.getPositionConfig();
      this.setCurrentConfig(result.list, { needSave: false });
      return JSON.stringify(result.list);
    } catch (err) {
      catchAndShowError(err);
      return null;
    }
  }

  private async savePositionConfig(configList: IOfficialAccountPosition[]) {
    try {
      await services.groupOfficial.savePositionConfig(configList);
    } catch (err) {
      catchAndShowError(err);
    }
  }

  private createConfig(list: IGroupOfficeAccountItem[]) {
    const configList = list.map((item) => ({
      id: item.id,
      list: item.officialInfoList.map((officialItem) => officialItem.id),
    }));
    this.setCurrentConfig(configList);
  }

  private findOfficialIdx(currentId: number) {
    const configs = this.getCurrentConfig;
    let groupIdx = -1;
    let idx = -1;
    if (configs) {
      const configList: IOfficialAccountPosition[] = JSON.parse(configs);
      for (let i = 0, len = configList.length; i < len; i += 1) {
        const resultIdx = configList[i].list.findIndex((item) => item === currentId);
        if (resultIdx > -1) {
          groupIdx = i;
          idx = resultIdx;
          break;
        }
      }
    }

    return [groupIdx, idx];
  }

  private syncConfig(list: IGroupOfficeAccountItem[]) {
    const configs = this.getCurrentConfig;
    if (!configs) return;

    const configList: IOfficialAccountPosition[] = JSON.parse(configs);
    const rawList = JSON.parse(JSON.stringify(list)) as IGroupOfficeAccountItem[];

    // 按照旧组排序更新List
    let tempList: IGroupOfficeAccountItem[] = [];
    configList.forEach((item) => {
      const resultIdx = rawList.findIndex((rawListItem) => rawListItem.id === item.id);
      if (resultIdx < 0 || item.id === 0) return;

      tempList.push(rawList.splice(resultIdx, 1)[0]);
    });
    tempList = tempList.concat(rawList);

    // 根据List修正分组排序
    const newConfigList = tempList.map((item) => {
      const currentConfig = configList.find((configItem) => configItem.id === item.id);
      if (!currentConfig) {
        return {
          id: item.id,
          list: item.officialInfoList.map((officialItem) => officialItem.id),
        };
      }

      let resultList: number[] = [];

      currentConfig.list.forEach((configItem) => {
        const idx = item.officialInfoList.findIndex((officialItem) => officialItem.id === configItem);
        if (idx < 0) return;
        resultList.push(item.officialInfoList.splice(idx, 1)[0].id);
      });

      resultList = resultList.concat(item.officialInfoList.map((officialItem) => officialItem.id));

      return {
        id: item.id,
        list: resultList,
      };
    });

    this.setCurrentConfig(newConfigList);
  }
}

export default new OfficialPosition();
