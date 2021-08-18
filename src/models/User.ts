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
