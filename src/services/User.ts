import request from '@/libs/request';
import { IGetUserInfoData, IUserInfo } from '../models/User';

export default class {
  async getUserInfo(): Promise<IResponse<IUserInfo>> {
    const res = await request.get<IResponse<IGetUserInfoData>>('/api/user/info');
    const result = {
      ...res.data,
      data: {
        ...res.data.data.userInfo,
        roleInfo: res.data.data.roleInfo,
        accountInfo: res.data.data.accountInfo,
      },
    };
    result.data.experienceFunctions = result.data.experienceFunctions || [];

    // STEP: 管理员开放一些特殊功能
    if (result.data.isAdmin) {
      result.data.experienceFunctions.push('dataOverview/fansSubscribeRetention');
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('push/customerService');
      result.data.experienceFunctions.push('keyword/autoCancelTag');
      result.data.experienceFunctions.push('subscribePush');
    }

    return result;
  }
}
