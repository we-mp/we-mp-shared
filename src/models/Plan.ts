import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';
import { Wechat } from 'wechat-mp-specs/typings/message';

/** 推送计划状态 */
export type IPushPlanItemStatus =
  | 'pushing' // 推送中
  | 'success' // 推送成功
  | 'fail' // 推送失败
  | 'planning' // 待推送
  | 'delete' // 已删除
  | 'pause'; // 已暂停

/** 推送计划类型 */
export type IPushPlanItemType =
  | 'immediately' // 立即推送
  | 'once'; // 定时推送

export type IPushPlanItemTypeWithAll = IPushPlanItemType | 'all'; // 全部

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
  /** 预估推送人数  */
  accruedNum: number;
  /** 实际推送人数  */
  actualNum: number;
  /** 推送公众号信息  */
  officialAccountList: IOfficeAccountItem[];
  /** 推送状态  */
  status: IPushPlanItemStatus;
  totalAccruedNum: number;
  totalActualNum: number;
  totalFailNum: number;
  totalPushNum: number;
  pushType: IPushPlanItemType;
}

/** 推送计划详细信息 */
export interface IPushPlanDetail extends IPushPlanItem {
  /** 推送内容列表 */
  message: Wechat.Message.IMessageItem;
  /** 推送公众号ids */
  targetOfficialAccountIds: number[];
  /** 转载是否继续推送 */
  sendIgnoreReprint: boolean;
  /** 是否出现在历史记录 */
  isToAll: boolean;
}

/** 新增推送计划主体 */
export interface IAddPushPlanBody {
  /** 推送公众号ids */
  targetOfficialAccountIds: number[];
  /** 方案名称 */
  name: string;
  /** 推送内容 */
  message: Wechat.Message.IMessageItem;
  /** 转载是否继续推送 */
  sendIgnoreReprint: boolean;
  /** 是否出现在历史记录 */
  isToAll: boolean;
  pushTime: number;
  pushType: IPushPlanItemType;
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
  appid: string;
  executeTime: number;
  headImageUrl: string;
  id: number;
  officialName: string;
  status: IPushPlanItemStatus;
}

/** 推送记录 */
export interface IGetPushPlanRecordInfo {
  accruedNum: number;
  actualNum: number;
  articleUrl: string;
  errors: string;
  failNum: number;
  officialInfo: {
    headImg: string;
    id: number;
    nickname: string;
    num: number;
  };
  useTime: number;
  id: number;
  status: IPushPlanItemStatus;
  pushTime: number;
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

export interface IMassPushPreviewInfo {
  oid: number;
  message: Wechat.Message.IMessageItem;
  isName: boolean;
  toUser: string;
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

export default class PlanModel {
  static getTargetStatusInfo(type: IPushPlanItemStatus) {
    return PUSH_TARGET_STATUS_INFO[type];
  }

  static getDefaultDetail(): IPushPlanDetail {
    return {
      name: '',
      pushTime: 0,
      createTime: 0,
      id: -1,
      accruedNum: 0,
      actualNum: 0,
      officialAccountList: [],
      status: 'planning',
      message: {
        msgType: 'text',
        data: {
          content: '',
        },
      },
      targetOfficialAccountIds: [],
      pushType: 'once',
      totalAccruedNum: 0,
      totalActualNum: 0,
      totalFailNum: 0,
      totalPushNum: 0,
      sendIgnoreReprint: false,
      isToAll: false,
    };
  }

  static getDefaultAddBody(): IAddPushPlanBody {
    return {
      name: '',
      message: {
        msgType: 'text',
        data: {
          content: '',
        },
      },
      targetOfficialAccountIds: [],
      pushType: 'once',
      pushTime: +new Date() + 1000,
      sendIgnoreReprint: false,
      isToAll: true,
    };
  }
}
