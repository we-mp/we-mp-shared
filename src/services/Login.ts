/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { AxiosResponse } from '@ice/runtime/node_modules/axios';
import { ILoginQRCodeCheckStatusData, ILoginQRCodeResData } from '../models/login';
import { IUserAccountInfo, IUserRoleInfo } from '../models/User';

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

  async getAccountList() {
    const res = await request.get<IResponse<{ list: Array<{ account: IUserAccountInfo; role: IUserRoleInfo }> }>>(
      '/api/account/get_roles',
    );
    return res.data;
  }

  async changeAccount(accountId: number) {
    type IRes = IResponse<{ token: string }>;

    const res = await request.post<{ accountId: number }, IRes>('/api/account/switch_account', {
      accountId,
    });
    return (res as unknown as AxiosResponse<IRes>).data;
  }

  async createAccount() {
    type IRes = IResponse<{ token: string }>;

    const res = await request.post<{ accountId: number }, IRes>('/api/account/create');
    return (res as unknown as AxiosResponse<IRes>).data;
  }
}
