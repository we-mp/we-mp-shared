export enum EActiveQrcodeStatus {
  STATR = 'start',
}

export enum EActiveQrcodeType {
  RANDOM = 'random',
  ORDER = 'order',
}

export enum EActiveQrcodeImageStatus {
  START = 'start',
}

export interface IActiveQrcodeImageItem {
  name: string;
  expire: number;
  link: string;
  mediaId: number;
  num: number;
  status: EActiveQrcodeImageStatus;
  type: 'localhost';
  useNum: number;
  todayNum: number;
  weight: number;
  close: boolean;
  loopNum: number;
  todayLimit: number;
}

export interface IActiveQrcodeTableItem {
  id: number;
  name: string;
  status: EActiveQrcodeStatus;
  type: EActiveQrcodeType;
  images: IActiveQrcodeImageItem[];
  totalTodayNum: number;
  totalNum: number;
  groupId: number;
  qrType: string;
  bid: string;
  bName: string;
  createTime: number;
}

export interface IActiveQrcodeBackground {
  background: string;
  backGroundWide: number;
  backGroundHigh: number;
  qrCodeWide: number;
  qrCodeHigh: number;
  qrCodeX: number;
  qrCodeY: number;
}

export interface IActiveQrcodePostObj {
  id: number;
  name: string;
  type: EActiveQrcodeType;
  images: IActiveQrcodeImageItem[];
  qrType: string;
  bid: string;
  logoUrl?: string;
  backGroundMessage?: IActiveQrcodeBackground;
}

export interface IActiveQrcodeDataItem {
  date: number;
  num: number;
}

export interface IActiveQrcodeDataDetailItem {
  date: number;
  num: number;
  name: string;
  link: string;
  linkKey: string;
}
