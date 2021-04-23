/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { ILoginQRCodeResData, IUserInfo } from '../models/login';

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

  async getUserInfo() {
    const res = await request.get<IResponse<IUserInfo>>('/api/user/info');
    return res.data;
  }
}
