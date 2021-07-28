import request from '@/libs/request';
import { IUserInfo } from '../models/User';

export default class {
  async getUserInfo() {
    const res = await request.get<IResponse<IUserInfo>>('/api/user/info');
    const result = res.data;
    result.data.experienceFunctions = result.data.experienceFunctions || [];

    // STEP: 管理员开放一些特殊功能
    if (result.data.isAdmin) {
      result.data.experienceFunctions.push('dataOverview/fansSubscribeRetention');
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('push/customerService');
      result.data.experienceFunctions.push('keyword/autoCancelTag');
      result.data.experienceFunctions.push('subscribePush')
    }

    return result;
  }
}
