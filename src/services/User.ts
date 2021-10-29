import request from '@/libs/request';
import { IGetUserInfoData, IUserInfo } from '../models/User';

const defaultRoleInfo = {
  headImgUrl: '',
  id: 0,
  name: '',
};

const defaultAccountInfo = {
  headImgUrl: '',
  id: 0,
  nickname: '',
};

export default class {
  async getUserInfo(): Promise<IResponse<IUserInfo>> {
    const res = await request.get<IResponse<IGetUserInfoData>>('/api/user/info');
    const result: IResponse<IUserInfo> = {
      ...res.data,
      data: {
        ...res.data.data.userInfo,
        roleInfo: res.data.data.roleInfo ? res.data.data.roleInfo : defaultRoleInfo,
        accountInfo: res.data.data.accountInfo ? res.data.data.accountInfo : defaultAccountInfo,
      },
    };
    result.data.experienceFunctions = result.data.experienceFunctions || [];
    result.data.isSuperAdmin = result.data.roleInfo.name === '超级管理员';

    // STEP: 管理员开放一些特殊功能
    if (result.data.isAdmin) {
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('massPush/filters');
      result.data.experienceFunctions.push('push/customerService');
      result.data.experienceFunctions.push('subscribePush');
      result.data.experienceFunctions.push('dataOverview/TradeData');
    }

    // STEP: 额外的用户开放的特殊功能
    const currentAccountId = res.data.data.accountInfo.id;
    const experienceAccountList = [6, 22, 231, 145, 195];
    if (experienceAccountList.indexOf(currentAccountId) >= 0) {
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('massPush/filters');
    }

    return result;
  }

  async putNickname(nickname: string) {
    const res = await request.post('/api/account/change_name', {
      name: nickname,
    });
    return res.data;
  }
}
