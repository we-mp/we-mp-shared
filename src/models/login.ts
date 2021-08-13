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
    remark: string;
    status: boolean;
  };
  role: {
    id: number;
    name: string;
    headImgUrl: string;
    accountId: number;
  };
}

export interface ILoginQRCodeCheckStatusData {
  token?: string;
  replyList?: ILoginAccountItem[];
}
