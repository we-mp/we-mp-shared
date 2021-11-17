export enum EConditionType {
  EQ = 'eq',
  LT = 'lt',
  LTE = 'lte',
  GT = 'gt',
  GTE = 'gte',
}

export enum EFilterType {
  /** 性别 */
  SEX = 'sex',
  /** 地区 */
  REGION = 'region',
  /** 关注时间 */
  SUBSCRIBE_TIME = 'subscribeTime',
  /** 来源 */
  SUBSCRIBE_SCENE = 'subscribeScene',
  /** 总活跃天数 */
  TOTAL_ACTIVE_TIME = 'totalActiveDay',
  /** 上次活跃时间 */
  LAST_ACTIVE_TIME = 'lastActiveTime',
  /** 近30天活跃天数 */
  LAST_30_ACTIVE_DAY = 'last30ActiveDay',
  /** 用户操作 */
  USER_IS_ACTIVE = 'user_is_active',
  /** 上一次活跃时间距离 */
  LAST_ACTIVE_TIME_FROM_TODAY = 'lastActiveTimeFromToday',
}

export const EFilterTypeText = {
  [EFilterType.SEX]: '性别',
  [EFilterType.REGION]: '地区',
  [EFilterType.SUBSCRIBE_TIME]: '关注时间',
  [EFilterType.SUBSCRIBE_SCENE]: '来源',
  [EFilterType.TOTAL_ACTIVE_TIME]: '总活跃天数',
  [EFilterType.LAST_ACTIVE_TIME]: '上次活跃时间',
  [EFilterType.LAST_30_ACTIVE_DAY]: '近30天活跃天数',
  [EFilterType.USER_IS_ACTIVE]: '用户操作',
  [EFilterType.LAST_ACTIVE_TIME_FROM_TODAY]: '上一次活跃时间距离',
};

export const EFilterTypeCode = {
  [EFilterType.SEX]: 1,
  [EFilterType.REGION]: 2,
  [EFilterType.SUBSCRIBE_TIME]: 5,
  [EFilterType.SUBSCRIBE_SCENE]: 6,
  [EFilterType.TOTAL_ACTIVE_TIME]: 7,
  [EFilterType.LAST_ACTIVE_TIME]: 8,
  [EFilterType.LAST_30_ACTIVE_DAY]: 9,
  [EFilterType.USER_IS_ACTIVE]: 10,
  [EFilterType.LAST_ACTIVE_TIME_FROM_TODAY]: 11,
};

export const EFilterCodeToType = {
  1: EFilterType.SEX,
  2: EFilterType.REGION,
  5: EFilterType.SUBSCRIBE_TIME,
  6: EFilterType.SUBSCRIBE_SCENE,
  7: EFilterType.TOTAL_ACTIVE_TIME,
  8: EFilterType.LAST_ACTIVE_TIME,
  9: EFilterType.LAST_30_ACTIVE_DAY,
  10: EFilterType.USER_IS_ACTIVE,
  11: EFilterType.LAST_ACTIVE_TIME_FROM_TODAY,
};

export interface ITargetFilterSexItem {
  /** 筛选类型 */
  type: EFilterType.SEX;
  /** 条件 */
  condition: EConditionType;
  /** 性别的ids  */
  data: number[];
}

export interface ITargetFilterRegionItem {
  /** 筛选类型 */
  type: EFilterType.REGION;
  /** 条件 */
  condition: EConditionType;
  /** 地区的名称  */
  data: string[];
}

export interface ITargetFilterSubscribeTimeItem {
  /** 筛选类型 */
  type: EFilterType.SUBSCRIBE_TIME;
  /** 条件 */
  condition: EConditionType;
  /** 关注时间  */
  data: number[];
}

export interface ITargetFilterSubscribeSceneItem {
  /** 筛选类型 */
  type: EFilterType.SUBSCRIBE_SCENE;
  /** 条件 */
  condition: EConditionType;
  /** 来源  */
  data: string[];
}

export interface ITargetFilterTotalActiveDayItem {
  /** 筛选类型 */
  type: EFilterType.TOTAL_ACTIVE_TIME;
  /** 条件 */
  condition: EConditionType;
  /** 总活跃天数  */
  data: number[];
}

export interface ITargetFilterLastActiveTimeItem {
  /** 筛选类型 */
  type: EFilterType.LAST_ACTIVE_TIME;
  /** 条件 */
  condition: EConditionType;
  /** 上次活跃时间  */
  data: number[];
}

export interface ITargetFilterLast30ActiveDayItem {
  /** 筛选类型 */
  type: EFilterType.LAST_30_ACTIVE_DAY;
  /** 条件 */
  condition: EConditionType;
  /** 总活跃天数  */
  data: number[];
}

export interface ITargetFilterLastActiveTimeFromTodayItem {
  /** 筛选类型 */
  type: EFilterType.LAST_ACTIVE_TIME_FROM_TODAY;
  /** 条件 */
  condition: EConditionType;
  /** 上一次活跃时间距今多少天  */
  data: number[];
}

export interface ITargetFilterUserIsActiveItem {
  /** 筛选类型 */
  type: EFilterType.USER_IS_ACTIVE;
  /** 条件 */
  condition: EConditionType;
  /** 用户是否活跃  */
  data: string[];
}

export type ITargetFilterItem =
  | ITargetFilterSexItem
  | ITargetFilterRegionItem
  | ITargetFilterSubscribeTimeItem
  | ITargetFilterSubscribeSceneItem
  | ITargetFilterTotalActiveDayItem
  | ITargetFilterLastActiveTimeItem
  | ITargetFilterLast30ActiveDayItem
  | ITargetFilterUserIsActiveItem
  | ITargetFilterLastActiveTimeFromTodayItem;

export interface IGetNewTargetFilterItem {
  code: number;
  operates: Array<{ msg: string; op: string; time: number }>;
}
