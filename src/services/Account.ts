/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';

export const AccountService = {
  async CreateUpgradeOrder({ num }: { num: number }) {
    const res = await request.post<
      IResponse<{
        orderId: string;
        qrcode: string;
      }>
    >('/api/account/buy/official_num', {
      num,
      type: 'renew',
    });
    return res.data.data;
  },
  async GetUpgradeOrder({ orderId }: { orderId: string }) {
    const res = await request.post<IResponse<{ ok: boolean }>>('/api/account/buy/official_num/order', {
      orderId,
    });
    return res.data.data;
  },
  async GetUpgradePayInfo({ orderId }: { orderId: string }) {
    const res = await request.post<
      IResponse<{
        config: {
          app_id: 'wx53fdd06dd718e04c';
          nonce_str: 'kEG9hYOqekeGkRKK';
          signature: '9436eec4855c6171cca9da8b350012a0580c4c66';
          timestamp: 1655287982;
          package: string;
          sign_type: string;
          pay_sign: string;
        };
      }>
    >('/api/account/h5/official/cps/pay_wx', {
      orderId,
    });
    return res.data.data;
  },
};
