export interface IFansTagItem {
  fansNum: number;
  id: number;
  name: string;
  wxID: number;
}

export interface IFansItem {
  city: string;
  country: string;
  groupId: number;
  headImgurl: string;
  id: number;
  nickname: string;
  openid: string;
  province: string;
  qrScene: number;
  qrSceneStr: string;
  remark: string;
  sex: number;
  subscribe: number;
  subscribeScene: string;
  subscribeTime: number;
  tagList: IFansTagItem[];
  tagIdList: number[];
  unionid: string;
}
