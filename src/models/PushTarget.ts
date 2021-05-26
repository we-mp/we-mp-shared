/** 推送对象类型 */
export type IPushTargetType =
  | 'all' // 全部粉丝
  | 'particular'; // 部分粉丝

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
interface IPushTargetFilterSexItem {
  /** 筛选类型 */
  type: 'sex';
  /** 是否包含条件 */
  isInclude: boolean;
  /** 性别的ids  */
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
  | IPushTargetFilterAbstractItem;

const PUSH_TARGET_TYPE_INFO: Record<IPushTargetType, { text: string; color: string }> = {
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
  static getTargetTypeInfo(type: IPushTargetType, suffix = '粉丝') {
    return (
      PUSH_TARGET_TYPE_INFO[type] ?? {
        text: `${type}${suffix}`,
        color: '',
      }
    );
  }
}
