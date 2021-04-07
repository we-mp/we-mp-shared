import { ITagItem } from './Tags';

export interface IFansItem {
  city: string;
  country: string;
  groupId: number;
  headImgUrl: string;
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
  tagList: ITagItem[];
  tagIdList: number[];
  unionid: string;
  /** 上次活跃时间 */
  lastTime: number;
}
