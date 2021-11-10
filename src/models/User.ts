import { IRolePermissionItem } from './Member';

export enum EUserVipLevel {
  NORMAL = 0,
  VIP1 = 1,
}

export const UserVipLevelText = {
  [EUserVipLevel.NORMAL]: '普通会员',
  [EUserVipLevel.VIP1]: '付费会员',
};

export enum EUserVipStatus {
  CAN_RENEW = 'renew',
  CAN_UPGRADE = 'upgrade',
  NOTHING = '',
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
}

export interface IUserRoleInfo {
  headImgUrl: string;
  id: number;
  name: string;
}

export interface IUserVipInfo {
  vipId: EUserVipLevel;
  expireTime: number;
  permission: EUserVipStatus;
  autoRenew: boolean;
}

export interface IGetUserInfoData {
  userInfo: IUserInfo;
  accountInfo: IUserAccountInfo & IUserVipInfo;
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
