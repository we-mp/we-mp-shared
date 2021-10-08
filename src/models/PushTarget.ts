/** 推送对象类型 已废弃 */
export type IPushTargetType =
  | 'all' // 全部粉丝
  | 'particular'; // 部分粉丝

export enum EPushTargetType {
  ALL = 'all',
  PARTICULAR = 'particular',
}

/** 推送对象筛选 - 标签 */
export interface IPushTargetFilterTagsItem {
  /** 筛选类型 */
  type: 'tags';
  /** 是否包含条件 */
  isInclude: boolean;
  /** 标签的名称  */
  data: string[];
}

/** 推送对象筛选 - 性别 */
export interface IPushTargetFilterSexItem {
  /** 筛选类型 */
  type: 'sex';
  /** 是否包含条件 */
  isInclude: boolean;
  /** 性别的ids  */
  data: number[];
}

/** 推送对象筛选 - 标签 */
export interface IPushTargetFilterActiveTimeItem {
  /** 筛选类型 */
  type: 'activeTime';
  /** 是否包含条件 */
  isInclude: boolean;
  /** 包含时间  */
  data: number[];
}

/** 推送对象筛选 - 抽象 */
interface IPushTargetFilterAbstractItem {
  /** 筛选类型 */
  type: string;
  /** 是否包含条件 */
  isInclude: boolean;
  /** 信息  */
  data: number[];
}

/** 推送对象筛选条件 */
export type IPushTargetFilterItem =
  | IPushTargetFilterTagsItem
  | IPushTargetFilterSexItem
  | IPushTargetFilterAbstractItem
  | IPushTargetFilterActiveTimeItem;

const PUSH_TARGET_TYPE_INFO: Record<EPushTargetType, { text: string; color: string }> = {
  all: {
    text: '全部',
    color: '#6adf7e',
  },
  particular: {
    text: '部分',
    color: '#8f87f5',
  },
};
export default class TargetModel {
  static getTargetTypeInfo(type: EPushTargetType, suffix = '粉丝') {
    return (
      PUSH_TARGET_TYPE_INFO[type] ?? {
        text: `${type}${suffix}`,
        color: '',
      }
    );
  }
}
