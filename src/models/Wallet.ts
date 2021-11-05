export interface IWalletInfo {
  id: number;
  balance: number;
}

export enum ERechargeMode {
  WX = 'wx',
}

export enum ERechargeResultStatus {
  WAITING = 0,
  SUCCESS = 1,
}

export interface IRechargeFormState {
  accountName: string;
  balance: number;
  rechargeMoney: number;
  rechargeMode: ERechargeMode;
}

export interface IPostRechargeRes {
  orderNo: string;
  qrCode: string;
}

export interface IPostRechargeCheckResult {
  createTime: number;
  id: number;
  money: number;
  orderNo: string;
  payTime: number;
  status: ERechargeResultStatus;
}
