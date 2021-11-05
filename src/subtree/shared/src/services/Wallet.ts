import request from '@/libs/request';
import { IPostRechargeCheckResult, IPostRechargeRes, IRechargeFormState, IWalletInfo } from '../models/Wallet';

export default class {
  async getWalletInfo() {
    const res = await request.get<IResponse<IWalletInfo>>('/api/wallet/info');
    return res.data;
  }

  async recharge(payload: IRechargeFormState) {
    const { rechargeMoney } = payload;
    const res = await request.post<IResponse<IPostRechargeRes>>('/api/wallet/recharge', {
      money: rechargeMoney,
    });
    return res.data;
  }

  async checkRecharge(orderNo: IPostRechargeRes['orderNo']) {
    const res = await request.get<IResponse<IPostRechargeCheckResult>>(`/api/wallet/recharge/check/${orderNo}`);
    return res.data;
  }
}
