/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { EUserVipStatus, IGetUserInfoData, IUserInfo, IUserVipOrderConfigInfo, VipType } from '../models/User';

const defaultRoleInfo = {
  headImgUrl: '',
  id: 0,
  name: '',
};

const defaultAccountInfo = {
  headImgUrl: '',
  id: 0,
  nickname: '',
  phone: '',
};

const defaultVipInfo = {
  status: EUserVipStatus.NORMAL,
  expireTime: 0,
  officialNum: 0,
  curYearlyFeed: 0,
  curYearlyRemainDay: 0,
  remainDay: 0,
  isExperience: false,
  records: [],
  type: VipType.EXPERIENCE,
  currentOfficialNum: 0,
};

export default class {
  async getUserInfo(): Promise<
    IResponse<
      IUserInfo & {
        vipPackageInfo: {
          maxPrice: number;
          unitPrice: number;
        };
      }
    >
  > {
    const res = await request.get<IResponse<IGetUserInfoData>>('/api/user/info');

    const result: IResponse<
      IUserInfo & {
        vipPackageInfo: {
          maxPrice: number;
          unitPrice: number;
        };
      }
    > = {
      ...res.data,
      data: {
        ...res.data.data.userInfo,
        roleInfo: res.data.data.roleInfo ? res.data.data.roleInfo : defaultRoleInfo,
        accountInfo: defaultAccountInfo,
        vipInfo: defaultVipInfo,
        vipPackageInfo: {
          maxPrice: 0,
          unitPrice: 0,
        },
      },
    };

    // STEP: 将vip信息从accountInfo中拆解出来
    if (res.data.data.accountInfo) {
      const { payInfo, ...accountInfo } = res.data.data.accountInfo;
      result.data.accountInfo = accountInfo;
      result.data.vipInfo = {
        status: payInfo.expireTime > +new Date() ? EUserVipStatus.VIP : EUserVipStatus.NORMAL,
        expireTime: payInfo.expireTime,
        officialNum: payInfo.officialNum,
        curYearlyFeed: payInfo.currentPrice,
        curYearlyRemainDay: payInfo.remainDay,
        remainDay: Math.floor(Math.abs(payInfo.expireTime - +new Date()) / (24 * 3600 * 1000)) + 1,
        isExperience: payInfo.type === 'experience',
        records: payInfo.items,
        type: payInfo.type,
        currentOfficialNum: payInfo.currentOfficialNum,
      };

      result.data.vipPackageInfo = {
        maxPrice: payInfo.maxPrice,
        unitPrice: payInfo.unitPrice,
      };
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
    const experienceAccountList = [1, 5, 6, 13, 15, 22, 23, 27, 145, 195, 343, 1039];

    if (experienceAccountList.indexOf(currentAccountId) >= 0) {
      result.data.experienceFunctions.push('massPush/isToAllSetting');
      result.data.experienceFunctions.push('dataOverview/TradeData');
      // STEP: 开放卡券相关功能
      result.data.experienceFunctions.push('messagePush/cardCouponPush');
      result.data.experienceFunctions.push('fansCenter/fansActivity/relativeCardCoupon');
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
