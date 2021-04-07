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
}

export interface IFansMessageItem {
  headImgUrl: string;
  id: number;
  lastTime: number;
  data: {
    content: string;
  };
  lastMsgType: string;
  name: string;
  unreadNum: number;
}

const FANS_MESSAGE_ITEM_DEFAULT = {
  headImgUrl: '',
  id: -1,
  lastTime: 0,
  lastContent: '',
  lastMsgType: 'text',
  name: '',
  unreadNum: 0,
};

export default class FansModel {
  static get FansModelMessageItemDefault() {
    return FANS_MESSAGE_ITEM_DEFAULT;
  }
}
