import request from '@/libs/request';
import { IOfficeAccountList, IOfficeAccountUpdateTimeList } from '../models/OfficialAccount';

export default class {
  async getList() {
    const res = await request.get<IResponse<IOfficeAccountList>>('/api/official_account/find?page=0&page_size=100');
    return res.data;
  }

  async getSubscribeUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/subscription/find_by_official', {
      ids,
    });
    return res.data;
  }

  async getMenuUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/menu/find_by_official', {
      ids,
    });
    return res.data;
  }

  async getKeywordUpdateTime(ids: number[]) {
    const res = await request.post<IResponse<IOfficeAccountUpdateTimeList>>('/api/keyword/find_by_official', {
      ids,
    });
    return res.data;
  }

  async previewMessage(id: number, messageList: Wechat.Message.IMessageItem[]) {
    return (await request.post('/api/push_plan/preview', { id, messageList })).data;
  }

  async getPreviewQrCode(id: number) {
    return (await request.get<IResponse<{ url: string; callback: string }>>(`/api/push_plan/preview/qr_code/${id}`))
      .data;
  }

  async getPreviewQrCodeResult(requestUrl: string) {
    return (await request.get<IResponse<{ isSet: boolean }>>(`${requestUrl}`)).data;
  }

  async delete(id: number) {
    return (await request.delete(`/api/official_account/delete/${id}`)).data;
  }
}
