import request from '@/libs/request';
import { EUserVipStatus, IGetUserInfoData, IUserInfo, IUserVipOrderConfigInfo } from '../models/User';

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

const defaultVipInfo = {
  permission: EUserVipStatus.NOTHING,
  vipId: 0,
  expireTime: 0,
  autoRenew: false,
};

export default class {
  async getUserInfo(): Promise<IResponse<IUserInfo>> {
    const res = await request.get<IResponse<IGetUserInfoData>>('/api/user/info');

    const result: IResponse<IUserInfo> = {
      ...res.data,
      data: {
        ...res.data.data.userInfo,
        roleInfo: res.data.data.roleInfo ? res.data.data.roleInfo : defaultRoleInfo,
        accountInfo: defaultAccountInfo,
        vipInfo: defaultVipInfo,
      },
    };

    // STEP: 将vip信息从accountInfo中拆解出来
    if (res.data.data.accountInfo) {
      const { permission, vipId, expireTime, autoRenew, ...accountInfo } = res.data.data.accountInfo;
      const vipInfo = { permission, vipId, expireTime, autoRenew };
      result.data.accountInfo = accountInfo;
      result.data.vipInfo = vipInfo;
    }

    result.data.experienceFunctions = result.data.experienceFunctions || [];
    result.data.isSuperAdmin = result.data.roleInfo.name === '超级管理员';

    // STEP: 管理员开放一些特殊功能
    if (result.data.isAdmin) {
      result.data.experienceFunctions.push('push/customerService');
      result.data.experienceFunctions.push('data/trade/income');
    }

    // STEP: 额外的用户开放的特殊功能
    const currentAccountId = res.data.data.accountInfo.id;
    const experienceAccountList = [1, 6, 22, 23, 27, 145, 195];

    if (experienceAccountList.indexOf(currentAccountId) >= 0) {
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('massPush/filters');
      result.data.experienceFunctions.push('dataOverview/TradeData');
    }

    if (currentAccountId === 13 && result.data.isSuperAdmin) {
      result.data.experienceFunctions.push('dataOverview/TradeData');
    }

    if (currentAccountId === 474) {
      result.data.experienceFunctions.push('massPush/isToAllSetting');
    }

    // 开放多图功能
    const multipleImageExperienceAccountList = [1, 6];
    if (multipleImageExperienceAccountList.indexOf(currentAccountId) >= 0) {
      result.data.experienceFunctions.push('message/multipleImage');
    }

    // 开放活码入口
    const activeQrcodeExperienceAccountList = [1, 6, 13, 343, 649, 1031];
    if (activeQrcodeExperienceAccountList.indexOf(currentAccountId) >= 0) {
      result.data.experienceFunctions.push('fans/activeQrcode');
    }

    return result;
  }

  async putNickname(nickname: string) {
    const res = await request.post('/api/account/change_name', {
      name: nickname,
    });
    return res.data;
  }

  async getVipOrderConfigInfo(autoRenew: boolean, permission: string) {
    const res = await request.get<IResponse<IUserVipOrderConfigInfo>>('/api/account/package/info', {
      params: {
        auto_renew: autoRenew,
        permission,
      },
    });
    return res.data;
  }

  async getVipAutoRenewStatus() {
    const res = await request.get('/api/account/account_vip/auto_renew');
    return res.data;
  }

  async postVipUpgrade(amount: number, autoRenew: boolean) {
    const res = await request.post('/api/account/accountVip/upgrade', {
      amount,
      autoRenew,
    });
    return res.data;
  }

  async postVipRenew(autoRenew: boolean) {
    const res = await request.post('/api/account/accountVip/renew', {
      autoRenew,
    });
    return res.data;
  }
}
