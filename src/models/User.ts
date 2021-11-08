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
}

export interface IUserAccountInfo {
  headImgUrl: string;
  id: number;
  nickname: string;
  vipId: EUserVipLevel;
  expireTime: number;
  permission: EUserVipStatus;
}

export interface IUserRoleInfo {
  headImgUrl: string;
  id: number;
  name: string;
}

export interface IGetUserInfoData {
  userInfo: IUserInfo;
  accountInfo: IUserAccountInfo;
  roleInfo: IUserRoleInfo;
}
