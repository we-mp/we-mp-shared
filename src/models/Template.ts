import { IPushSchedule } from './Schedule';
import { IPushTargetFilterItem, IPushTargetType } from './Target';

/** 推送方案Item */
export interface IPushTemplateItem {
  /** 方案id */
  id: number;
  /** 方案名称 */
  name: string;
  /** 新增时间 */
  createTime: number;
  /** 更新时间 */
  updateTime: number;
  /** 推送对象类型 */
  targetType: IPushTargetType;
}

/** 推送方案列表 */
export interface IPushTemplateList {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IPushTemplateItem[];
}

/** 推送方案详情 */
export interface IPushTemplateDetail extends IPushTemplateItem {
  /** 方案描述 */
  desc: string;
  /** 推送内容 */
  messageList: Wechat.Message.IMessageItem[];
  /** 推送对象筛选条件 */
  targetFilters: IPushTargetFilterItem[];
  /** 推送时间安排 */
  pushSchedule: IPushSchedule;
}

/** 新增推送方案主体 */
export interface IAddPushTemplateBody {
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

/** 更新推送方案主体 */
export type IPutPushTemplateBody = IAddPushTemplateBody;

export default class TemplateModel {
  static getDefaultDetail(): IPushTemplateDetail {
    return {
      id: -1,
      name: '',
      desc: '',
      targetType: 'all',
      updateTime: 0,
      createTime: 0,
      messageList: [],
      targetFilters: [],
      pushSchedule: {
        type: 'once',
        data: 0,
      },
    };
  }

  static getDefaultAddPostBody(): IAddPushTemplateBody {
    return {
      name: '',
      targetType: 'all',
      messageList: [],
      targetOfficialAccountIds: [],
      targetFilters: [],
      pushSchedule: {
        type: 'once',
        data: 0,
      },
    };
  }
}
