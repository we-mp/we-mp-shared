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
};
