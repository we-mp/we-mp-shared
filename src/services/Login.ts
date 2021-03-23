/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { ILoginQRCodeResData } from '../models/login';

export default class {
  async getQRCode() {
    const res = await request.get<ILoginQRCodeResData>('/api/login/wx_qr_code');
    return res.data;
  }

  async getQRCodeStatus(url: string) {
    const res = await request.get<
      IResponse<{
        token: string;
        token_expire: number;
      }>
    >(url);
    return res.data;
  }
}
