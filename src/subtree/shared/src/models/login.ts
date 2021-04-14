export type ILoginQRCodeResData = IResponse<{
  callback: string;
  url: string;
}>;

export interface IUserInfo {
  id: number;
  headImgUrl: string;
  nickname: string;
}
