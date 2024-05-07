import { Wechat } from 'wechat-mp-specs/typings/message';
import { EMessageIntervalType, IDelayMessageItem, IMessageIntervalItem } from './MessageInterval';

/** 关键词回复计划关键词触发类型 */
export type IReplyKeywordsPlanKeywordTriggerType =
  | 'equal' // 等于
  | 'container'; // 包含

/** 关键词回复计划状态 */
export type IReplyKeywordsPlanStatus =
  | 'pause' // 未启用
  | 'delete' // 已删除
  | 'runing'; // 已启用

/** 关键词复制类型 */
export type IReplyKeywordsPlanSyncType =
  | 'all' // 复制所有
  | 'one'; // 复制一个

export interface IReplyKeywordsItem {
  /** 关键词名称 */
  content: string;
  /** 关键词类型 */
  targetType: IReplyKeywordsPlanKeywordTriggerType;
}
/** 关键词回复计划基础类型 */
export interface IGetReplyKeywordsPlanListItemBase {
  /** 计划id */
  id: number;
  /** 计划名称 */
  name: string;
  /** 计划状态 */
  state: IReplyKeywordsPlanStatus;
  /** 计划关键词 */
  keywordList: IReplyKeywordsItem[];
  /** 创建时间 */
  createTime: number;
  /** 更新时间 */
  updateTime: number;
}

/** 关键词回复计划列表记录 */
export interface IGetReplyKeywordsPlanListItem extends IGetReplyKeywordsPlanListItemBase {
  /** 回复总条数 */
  replyCount: number;
  /** 回复条数信息 */
  replyDetailCount: {
    /** 文本总条数 */
    text: number;
    /** 图片总条数 */
    image: number;
    /** 小程序总条数 */
    miniProgramPage: number;
  };
}

/** 关键词回复计划详情 */
export interface IGetReplyKeywordsPlan extends IGetReplyKeywordsPlanListItemBase {
  /** 回复内容列表 */
  replyList: Wechat.Message.IMessageItem[];
  tagIds: number[];
  unTagIds: number[];
  delayReplyList: IDelayMessageItem[];
  individualizationStatus: IReplyKeywordsPlanStatus;
  tagReplyList: IKeywordCustomReplyItem[];
}

export interface IKeywordCustomReplyItem {
  name: string;
  tagId: number;
  replyList: Wechat.Message.IMessageItem[];
  status: IReplyKeywordsPlanStatus;
}

export interface IKeywordDetailPostObj extends IGetReplyKeywordsPlanListItemBase {
  replyList: Wechat.Message.IMessageItem[];
  tagIds: number[];
  unTagIds: number[];
  intervalList: IMessageIntervalItem[];
  intervalType: EMessageIntervalType;
  customStatus: boolean;
  customReplyList: IKeywordCustomReplyItem[];
}

/** 获取关键词回复计划列表响应主体 */
export interface IGetReplyKeywordsPlanListRes {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IGetReplyKeywordsPlanListItem[];
}

/** 关键词复制检查结果 */
export interface IReplyKeywordsPlanSyncRepeatItem {
  officialId: number;
  officialName: string;
  repeatNum: number;
}
export interface IReplyKeywordsPlanSyncRepeat {
  list: IReplyKeywordsPlanSyncRepeatItem[];
}
