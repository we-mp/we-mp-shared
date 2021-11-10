export type IApplicationType = 'all' | 'system';

export type IApplicationStatus = 'open' | 'stop';

export interface IApplicationItem {
  id: number;
  name: string;
  imgUrl: string;
  description: string;
  type: IApplicationType;
  status: IApplicationStatus;
  isPay: boolean;
}

export interface ISystemApplicationItem extends IApplicationItem {
  applicationId: number;
  isAdd: boolean;
}

export interface IApplicationInfo {
  id: number;
  name: string;
  imgUrl: string;
  description: string;
  callbackUrl: string;
  token: string;
  appid: string;
  secret: string;
  type: IApplicationType;
  status: IApplicationStatus;
  isPay: boolean;
  managerUrl: string;
  settingUrl: string; // 内嵌设置的页面 临时前端处理
  detail: string;
  // /** 公众号可用性 没有则说明全部开启 */
  // officialIds?: number[];
  officialInfos: Array<{
    headImgUrl: string;
    id: number;
    name: string;
  }>;
}

export default class ApplicationModel {
  static get defaultInfo() {
    const result: IApplicationInfo = {
      id: 0,
      name: '',
      imgUrl: '',
      description: '',
      callbackUrl: '',
      token: '',
      appid: '',
      secret: '',
      type: 'all',
      status: 'stop',
      isPay: false,
      managerUrl: '',
      detail: '',
      officialInfos: [],
    };

    return result;
  }
}

export interface IApplicationItemInfo {
  name: string;
  imgUrl: string;
  accountName: string;
  status: 'stop' | 'open';
}
