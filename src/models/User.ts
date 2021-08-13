export interface IUserInfo {
  id: number;
  headImgUrl: string;
  nickname: string;
  isAdmin: boolean;
  isAdminMode: boolean;
  experienceFunctions: string[];
  accountInfo?: IUserAccountInfo;
  roleInfo?: IUserRoleInfo;
}

export interface IUserAccountInfo {
  headImgUrl: string;
  id: number;
  nickname: string;
}

export interface IUserRoleInfo {
  accountId: number;
  headImgUrl: string;
  id: number;
  name: string;
}

export interface IGetUserInfoData {
  userInfo: IUserInfo;
  accountInfo: IUserAccountInfo;
  roleInfo: IUserRoleInfo;
}
