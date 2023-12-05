/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { VipType } from '../models/User';

export type IAccountCreateUpgradeOrderRes = {
  orderId: string;
  qrcode: string;
  price: number;
  originPrice: number;
  yearBillList: Array<{
    year: '2023年8月~2024年8月';
    day: 365;
    originPrice: 15300;
    price: 10800;
  }>;
  renewDetailList: Array<{
    name: '基础套餐费';
    num: 23;
    discount: '0.8';
    price: 11040;
    originPrice: 13800;
  }>;
};
export const AccountService = {
  async CreateUpgradeOrder(payload: { num: number; type: 'renew' | 'upgrade'; userType: VipType; code?: string }) {
    const res = await request.post<IResponse<IAccountCreateUpgradeOrderRes>>('/api/account/buy/official_num', payload);
    return res.data.data;
  },
  async GetUpgradeOrder({ orderId }: { orderId: string }) {
    const res = await request.post<
      IResponse<{
        goodsName: string;
        num: number;
        ok: boolean;
        price: number;
        title: string;
      }>
    >('/api/account/buy/official_num/order', {
      orderId,
    });
    return res.data.data;
  },
  async GetUpgradePayInfo(payload: { orderId: string; openId: string }) {
    const res = await request.post<
      IResponse<{
        payInfo: {
          appId: 'wx53fdd06dd718e04c';
          nonceStr: string;
          package: 'prepay_id=wx15185249703935f0db31b70f5b0c050000';
          paySign: string;
          prepay_id: 'wx15185249703935f0db31b70f5b0c050000';
          signType: 'RSA';
          timeStamp: '1655290369';
        };
      }>
    >('/api/account/h5/official/cps/pay_wx', payload);
    return res.data.data;
  },

  async CreateExpandOrder({ num, type, code }: { num: number; type: 'expansion' | 'shrink'; code?: string }) {
    const res = await request.post<
      IResponse<{
        orderId: string;
        qrcode: string;
        price: number;
        originPrice: number;
      }>
    >('/api/account/buy/official_num', {
      num,
      type,
      code,
    });
    return res.data.data;
  },
  async GetExpandOrder({ orderId }: { orderId: string }) {
    const res = await request.post<
      IResponse<{ goodsName: string; num: number; ok: boolean; price: number; title: string }>
    >('/api/account/buy/official_num/order', {
      orderId,
    });
    return res.data.data;
  },
  async GetExpandPayInfo({ orderId }: { orderId: string }) {
    const res = await request.post<
      IResponse<{
        payInfo: {
          appId: 'wx53fdd06dd718e04c';
          nonceStr: string;
          package: 'prepay_id=wx15185249703935f0db31b70f5b0c050000';
          paySign: string;
          prepay_id: 'wx15185249703935f0db31b70f5b0c050000';
          signType: 'RSA';
          timeStamp: '1655290369';
        };
      }>
    >('/api/account/h5/official/cps/pay_wx', {
      orderId,
    });
    return res.data.data;
  },
  async SubmitShrink({ orderId }: { orderId: string }) {
    const res = await request.post<IResponse<{}>>('/api/account/vip/shrink', {
      orderId,
    });
    return res.data.data;
  },
  async BindPhoneSendCode(payload: { phone: string }) {
    const res = await request.post<{ data: {} }>('/api/account/phone/send', payload);
    return res.data.data;
  },
  async BindPhoneSubmit(payload: { phone: string; code: string }) {
    const res = await request.post<{ data: {} }>('/api/account/phone/bind', payload);
    return res.data.data;
  },
  async DiscountCodeRecords(payload: { codeId: number; page: number; pageSize: number }) {
    const res = await request.post<{
      data: {
        list: Array<{
          commission: 0;
          id: 2463;
          nickname: '';
          originalPrice: 3600;
          payTime: 1659755942000;
          totalPrice: 3168;
        }>;
        page: number;
        pageSize: number;
        total: number;
      };
    }>('/api/account/discountCode/records', payload);
    return res.data.data;
  },
  async DiscountCodeList() {
    const res = await request.post<{
      data: {
        list: Array<{
          code: 'ec8d1c';
          commissionRate: 0;
          discount: 0.88;
          id: 2;
        }>;
        totalCommission: number;
      };
    }>('/api/account/discountCode/list');
    return res.data.data;
  },
};
