import { IRolePermissionItem } from './Member';

export enum EUserVipStatus {
  NORMAL,
  VIP,
  EXPIRED,
}

export interface IUserInfo {
  id: number;
  headImgUrl: string;
  nickname: string;
  isAdmin: boolean;
  isAdminMode: boolean;
  isSuperAdmin: boolean;
  experienceFunctions: string[];
  accountInfo: IUserAccountInfo;
  roleInfo: IUserRoleInfo;
  vipInfo: IUserVipInfo;
}

export interface IUserAccountInfo {
  headImgUrl: string;
  id: number;
  nickname: string;
  phone: string;
  experiencePermissions: string[];
}

export interface IUserRoleInfo {
  headImgUrl: string;
  id: number;
  name: string;
}

export enum VipType {
  EXPERIENCE = 'experience',
  FORMAL = 'formal',
  ADVANCED = 'advanced',
}
export interface IUserVipInfo {
  expireTime: number;
  status: EUserVipStatus;
  officialNum: number;
  remainDay: number;
  curYearlyFeed: number;
  curYearlyRemainDay: number;
  isExperience: boolean;
  records: IGetUserInfoData['accountInfo']['payInfo']['items'];
  type: VipType;
  currentOfficialNum: number;
}

export interface IGetUserInfoData {
  userInfo: IUserInfo;
  accountInfo: IUserAccountInfo & {
    payInfo: {
      expireTime: number;
      maxPrice: number;
      officialNum: number;
      remainPrice: number;
      unitPrice: number;
      currentPrice: number;
      remainDay: number;
      type: VipType;
      currentOfficialNum: number;
      items: Array<{
        endDate: number;
        id: number;
        num: number;
        price: number;
        startDate: number;
        status: number;
        type: 'formal' | 'experience';
      }>;
    };
  };
  roleInfo: IUserRoleInfo;
}

export interface IUserVipOrderConfigPackageItem {
  unitPrice: number;
}
export interface IUserVipOrderConfigInfo {
  fansNum: number;
  amount: number;
  balance: number;
  list: IUserVipOrderConfigPackageItem[];
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface IUserPermissionItem extends IRolePermissionItem {}

export function getPermissionOpenKeyList(list: IUserPermissionItem[]) {
  let result: string[] = [];

  list.forEach((item) => {
    if (item.open) {
      result.push(item.key);
    }
    if (item.child) {
      result = result.concat(getPermissionOpenKeyList(item.child));
    }
  });

  return result;
}
