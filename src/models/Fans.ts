import { Wechat } from 'wechat-mp-specs/typings/message';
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
  /** 上次互动时间 */
  lastTime: number;
  /** 总互动天数 */
  activityDay: number;
  /** 近30天互动天数 */
  recent30: number;
  /** 上次活跃时间 */
  activeTime: number;
  /** 总活跃天数 */
  activeDay: number;
  /** 近30天活跃时间 */
  recentActive30: number;
}

export interface IFansMessageItem {
  headImgUrl: string;
  id: number;
  lastTime: number;
  lastContent: string;
  lastMsgType: string;
  name: string;
  unreadNum: number;
  key: number;
}

export interface IFansMessageChatItem {
  createTime: number;
  msg: Wechat.Message.IMessageItem & {
    isMine: boolean;
  };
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
