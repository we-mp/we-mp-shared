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
};
