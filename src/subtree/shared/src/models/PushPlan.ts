import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { IPushSchedule } from './PushSchedule';
import { IPushTargetFilterItem, IPushTargetType } from './PushTarget';

/** 推送计划状态 */
export enum IPushPlanItemStatus {
  PUSHING = 'pushing', // 推送中
  SUCCESS = 'success', // 推送成功
  FAIL = 'fail', // 推送失败
  PLANNING = 'planning', // 待推送
  DELETE = 'delete', // 已删除
  PAUSE = 'pause', // 已暂停
}

/** 推送计划类型 */
export type IPushPlanItemType =
  | 'regular' // 定期
  | 'loop'; // 周期

export type IPushPlanItemTypeWithAll = IPushPlanItemType | 'all'; // 全部

export type IPushPlanPushScheduleType = IPushSchedule['type'];

/** 推送计划Item */
export interface IPushPlanItem {
  /** 计划ID  */
  id: number;
  /** 计划名称  */
  name: string;
  /** 创建时间 */
  createTime: number;
  /** 推送时间  */
  pushTime: number;
  /** 上次推送时间 */
  lastTime: number;
  /** 下次推送时间 */
  nextTime: number;
  /** 推送对象类型 */
  targetType: IPushTargetType;
  /** 预估推送人数  */
  accruedNum: number;
  /** 实际推送人数  */
  actualNum: number;
  /** 推送公众号信息  */
  officialAccountList: IOfficeAccountItem[];
  /** 推送状态  */
  status: IPushPlanItemStatus;
  /** 推送类型 */
  type: IPushPlanItemType;
  pushSchedule: IPushSchedule;
  totalAccruedNum: number;
  totalActualNum: number;
  totalFailNum: number;
  totalPushNum: number;
  pushDescription: string;
  errors: Array<{ id: number; headImg: string; nickname: string; fail: string }>;
}

export interface IPushPlanHasChildrenRecordItem extends IPushPlanItem {
  children: IPushPlanItem[];
}

/** 推送计划列表响应 */
export interface IPushPlanList {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IPushPlanItem[];
}

/** 推送计划详细信息 */
export interface IPushPlanDetail extends IPushPlanItem {
  /** 推送内容列表 */
  messageList: Wechat.Message.IMessageItem[];
  /** 推送公众号ids */
  targetOfficialAccountIds: number[];
  /** 推送对象筛选条件 */
  targetFilters: IPushTargetFilterItem[];
  /** 推送时间安排 */
  pushSchedule: IPushSchedule;
}

/** 新增推送计划主体 */
export interface IAddPushPlanBody {
  /** 推送公众号ids */
  targetOfficialAccountIds: number[];
  /** 方案名称 */
  name: string;
  /** 推送内容 */
  messageList: Wechat.Message.IMessageItem[];
  /** 推送对象类型 */
  targetType: IPushTargetType;
  /** 推送对象筛选条件 */
  targetFilters: IPushTargetFilterItem[];
  /** 推送时间安排 */
  pushSchedule: IPushSchedule;
}

/** 新增推送计划返回 */
export interface IAddPushPlanResData {
  /** 计划id */
  id: number;
}

/** 更新推送计划主体 */
export type IPutPushPlanBody = IAddPushPlanBody;

/** 获取预计推送人数请求主体 */
export interface IGetPushPlanAccruedNumInfoBody {
  /** 推送公众号ids */
  targetOfficialAccountIds: number[];
  /** 推送对象类型 */
  targetType: IPushTargetType;
  /** 推送对象筛选条件 */
  targetFilters: IPushTargetFilterItem[];
}

/** 获取预计推送人数信息 */
export interface IGetPushPlanAccruedNumInfo {
  /** 总预估推送人数 */
  total: number;
  officialAccountList: Array<{
    /** 公众号id */
    id: number;
    /** 预估推送人数 */
    num: number;
  }>;
}

/** 公众号单独推送记录 */
export interface IGetPushPlanOfficialAccountRecordItem {
  actualNum: number;
  accruedNum: number;
  appid: string;
  executeTime: number;
  headImageUrl: string;
  id: number;
  officialName: string;
  status: IPushPlanItemStatus;
}

/** 推送记录 */
export interface IGetPushPlanRecordInfo {
  id: number;
  accruedNum: number;
  actualNum: number;
  name: string;
  officialList: IGetPushPlanOfficialAccountRecordItem[];
  pushTime: number;
  status: IPushPlanItemStatus;
  executeTime: number;
  errors: string;
}
interface PushTargetStatusInfoItem {
  text: string;
  color: string;
  backgroundColor: string;
  icon?: string;
}

export interface IPushPlanExecuteInfo {
  /** 预估人数  */
  accruedNum: number;
  /** 实际人数  */
  actualNum: number;
  /** 推送时间  */
  pushTime: number;
  /** 执行时间  */
  executeTime: number;
  /** 公众号  */
  officialInfoList: Array<{
    /** 名称  */
    officialName: string;
    /** 头像  */
    headImageUrl: string;
    /** 实际  */
    actualNum: number;
    /** 时间  */
    executeTime: number;
  }>;
  /** 当前进度[前] */
  process: number;
  /** 预计剩余时间[前] */
  lastTime: number;
  /** 计划状态[前] */
  status: IPushPlanItemStatus;
}

const PUSH_TARGET_STATUS_INFO: Record<IPushPlanItemStatus, PushTargetStatusInfoItem> = {
  planning: {
    text: '待推送',
    color: '#349BB8',
    // backgroundColor: '#E0F8FF',
    backgroundColor: '',
  },
  pushing: {
    text: '推送中',
    color: '#3D6BDB',
    backgroundColor: '#E0E9FF',
    icon: 'ellipsis',
  },
  success: {
    text: '推送成功',
    color: '#16AD5E',
    backgroundColor: '#E0FCEE',
    icon: 'success',
  },
  fail: {
    text: '推送失败',
    color: '#EC7424',
    backgroundColor: '#FFF5F0',
    icon: 'warning',
  },
  delete: {
    text: '已删除',
    color: '#E59685',
    backgroundColor: '', // #FFF0F0
  },
  pause: {
    text: '已暂停',
    color: '#9AA1AA',
    backgroundColor: '', // #EFF1F3
  },
};

const PUSH_SCHEDULE_TYPE_INFO: Record<IPushPlanPushScheduleType, PushTargetStatusInfoItem> = {
  immediately: {
    text: '立即',
    color: '#349BB8',
    // backgroundColor: '#E0F8FF',
    backgroundColor: '',
  },
  once: {
    text: '定时',
    color: '#3D6BDB',
    backgroundColor: '#E0E9FF',
    icon: 'ellipsis',
  },
  everyday: {
    text: '每日',
    color: '#16AD5E',
    backgroundColor: '#E0FCEE',
    icon: 'success',
  },
  week: {
    text: '每周',
    color: '#EC7424',
    backgroundColor: '#FFF5F0',
    icon: 'warning',
  },
};

export default class PlanModel {
  static getTargetStatusInfo(type: IPushPlanItemStatus) {
    return PUSH_TARGET_STATUS_INFO[type];
  }

  static getPushScheduleTypeInfo(type: IPushPlanPushScheduleType) {
    return PUSH_SCHEDULE_TYPE_INFO[type];
  }

  static getDefaultDetail(): IPushPlanDetail {
    return {
      name: '',
      targetType: 'all',
      pushTime: 0,
      lastTime: 0,
      createTime: 0,
      id: -1,
      accruedNum: 0,
      actualNum: 0,
      officialAccountList: [],
      status: IPushPlanItemStatus.PLANNING,
      messageList: [],
      targetOfficialAccountIds: [],
      targetFilters: [],
      pushSchedule: {
        type: 'once',
        data: 0,
      },
      nextTime: 0,
      type: 'regular',
      totalAccruedNum: 0,
      totalActualNum: 0,
      totalFailNum: 0,
      totalPushNum: 0,
      pushDescription: '',
      errors: [],
    };
  }

  static getDefaultAddBody(): IAddPushPlanBody {
    return {
      name: '',
      targetType: 'all',
      messageList: [],
      targetOfficialAccountIds: [],
      targetFilters: [],
      pushSchedule: {
        type: 'once',
        data: +new Date() + 1000,
      },
    };
  }
}
