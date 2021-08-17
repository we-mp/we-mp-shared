export type ILoginQRCodeResData = IResponse<{
  callback: string;
  url: string;
  key: string;
}>;

export interface ILoginAccountItem {
  account: {
    id: number;
    nickname: string;
    headImgUrl: string;
  };
  role: {
    id: number;
    name: string;
    headImgUrl: string;
  };
}

export interface ILoginQRCodeCheckStatusData {
  token?: string;
  list?: ILoginAccountItem[];
}
