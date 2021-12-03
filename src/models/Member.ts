export enum EMemberType {
  Admin = '管理员',
  Operate = '运营者',
  KF = '客服',
}

export interface IGetMemberAddQrCodeResData {
  url: string;
  callback: string;
  key: string;
}

export interface IGetMemberTableItem {
  accountId: number;
  headImgUrl: string;
  id: number;
  nickname: string;
  roleId: number;
  roleName: string;
  status: boolean;
}

export interface IGetMemberGroupTableItem {
  accountId: number;
  headImgUrl: string;
  id: number;
  name: string;
}

export interface IRolePermissionItem {
  id: number;
  key: string;
  name: string;
  open: boolean;
  child?: IRolePermissionItem[];
}
