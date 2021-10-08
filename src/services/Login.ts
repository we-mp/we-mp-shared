/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { ILoginQRCodeCheckStatusData, ILoginQRCodeResData } from '../models/login';

export default class {
  async getQRCode() {
    const res = await request.get<ILoginQRCodeResData>('/api/login/wx_qr_code');
    return res.data;
  }

  async getQRCodeStatus(url: string) {
    const res = await request.get<IResponse<ILoginQRCodeCheckStatusData>>(url);
    return res.data;
  }

  async getAccountToken(code: string, accountId: number) {
    const res = await request.get<
      IResponse<{
        token: string;
      }>
    >('/api/login/second', {
      params: {
        code,
        accountId,
      },
    });
    return res.data;
  }
}
