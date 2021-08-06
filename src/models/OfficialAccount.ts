/* eslint-disable @typescript-eslint/indent */
/** 公众号类型 */
enum OfficeAccountServiceType {
  /** 订阅号 */
  SUBSCRIBE,
  /** 老订阅号 */
  SUBSCRIBE_UPGRADE,
  /** 服务号 */
  SERVICE,
}

/** 公众号认证状态 */
enum OfficeAccountVerifyType {
  /** 未认证 */
  UN_VERIFY = -1,
  /** 微信认证 */
  VERIFY_WECHAT,
  /** 新浪微博认证 */
  VERIFY_SINA_WEIBO,
  /** 腾讯微博认证 */
  VERIFY_TX_WEIBO,
  /** 待认证微信名称 */
  NAME_VERIFY_WECHAT,
  /** 待认证新浪微博名称 */
  NAME_VERIFY_SINA_WEIBO,
  /** 待认证腾讯微博名称 */
  NAME_VERIFY_TX_WEIBO,
}

/** 公众号item */
export interface IOfficeAccountItem {
  /** 公众号id */
  id: number;
  /** 别名 */
  // alias: string;
  /** 公众号appId */
  appId: string;
  /** logo */
  headImg: string;
  /** 公众号名称 */
  nickname: string;
  /** 公众号原始Id */
  // userName: string;
  /** 二维码  */
  qrcodeUrl: string;
  /** 主体名称 */
  // principalName: string;
  /** 公众号类型 */
  serviceTypeInfo: OfficeAccountServiceType;
  /** 公众号认证状态 */
  verifyTypeInfo: OfficeAccountVerifyType;
  // open_card: string;
  // open_pay: string;
  // open_scan: string;
  // open_shake: string;
  // open_store: string;
  // funcInfo: number[];
  // businessInfo: { open_card: string; open_pay: string; open_scan: string; open_shake: string; open_store: string };
  isMaster: boolean;
  haveRelation: boolean;
  masterInfo: Omit<IOfficeAccountItem, 'masterInfo'>;
  activityFansNum: number;
  fansNum: number;
  interactionRate: number;
  keywordSwitch: boolean;
}

/** 公众号列表 */
export interface IOfficeAccountList {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IOfficeAccountItem[];
}

export interface IOfficialAccountExtraItem extends IOfficeAccountItem {
  time?: string;
}

/** 按分组公众号列表 */
export interface IGroupOfficeAccountItem {
  id: number;
  name: string;
  officialInfoList: IOfficeAccountItem[];
  // officialNum: number;
  // userID: number;
  masterId: number; // 服务端暂时没有返回
}
export interface IGroupOfficeAccountList {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IGroupOfficeAccountItem[];
}

export interface IOfficeAccountUpdateTimeList {
  officialAccountList: Array<{
    id: number;
    time: number;
  }>;
}

export interface IOfficialRelationCheckResult {
  haveRelation: boolean;
  isMaster: boolean;
  masterInfo: { id: number; nickname: string; headImg: string };
  slaveIds: number[];
}

const VERIFY_INFO: Record<
  OfficeAccountVerifyType,
  {
    text: string;
    color: number[];
  }
> = {
  [OfficeAccountVerifyType.UN_VERIFY]: {
    text: '未认证',
    color: [],
  },
  [OfficeAccountVerifyType.VERIFY_WECHAT]: {
    text: '已认证',
    color: [87, 189, 106],
  },
  [OfficeAccountVerifyType.VERIFY_SINA_WEIBO]: {
    text: '已认证', // 新浪微博认证
    color: [87, 189, 106],
  },
  [OfficeAccountVerifyType.VERIFY_TX_WEIBO]: {
    text: '已认证', // 腾讯微博认证
    color: [87, 189, 106],
  },
  [OfficeAccountVerifyType.NAME_VERIFY_WECHAT]: {
    text: '已认证', // 待认证微信名称
    color: [87, 189, 106],
  },
  [OfficeAccountVerifyType.NAME_VERIFY_SINA_WEIBO]: {
    text: '已认证', // 待认证新浪微博名称
    color: [87, 189, 106],
  },
  [OfficeAccountVerifyType.NAME_VERIFY_TX_WEIBO]: {
    text: '已认证', // 待认证腾讯微博名称
    color: [87, 189, 106],
  },
};

export default class OfficialAccountModel {
  static getVerifyTypeInfo(type: OfficeAccountVerifyType) {
    return VERIFY_INFO[type];
  }

  static get defaultItem(): IOfficeAccountItem {
    const baseInfo: Omit<IOfficeAccountItem, 'masterInfo'> = {
      id: -1,
      appId: '',
      headImg: '',
      nickname: '',
      serviceTypeInfo: OfficeAccountServiceType.SERVICE,
      verifyTypeInfo: OfficeAccountVerifyType.UN_VERIFY,
      isMaster: false,
      haveRelation: false,
      activityFansNum: 0,
      fansNum: 0,
      qrcodeUrl: '',
      interactionRate: 0,
      keywordSwitch: true,
    };

    return {
      ...baseInfo,
      masterInfo: baseInfo,
    };
  }
}

export interface IOfficialAccountCommonMiniProgramFuncItem {
  id: number;
  status: number;
  name: string;
}
export interface IOfficialAccountCommonMiniProgramItem {
  id: number;
  officialId: number;
  nickname: string;
  headImgUrl: string;
  status: number;
  appid: string;
  source: string;
  funcInfos: IOfficialAccountCommonMiniProgramFuncItem[];
  selected: number;
  username: string;
  email: string;
  nearbyDisplayStatus: number;
  copyverifyStatus: number;
  released: number;
}
