import request from '@/libs/request';
import { IActiveQrcodePostObj, IActiveQrcodeTableItem } from '@/subtree/shared/src/models/ActiveQrcode';

export default class {
  async getList(page: number, pageSize: number) {
    const res = await request.get<IResponse<IPage<IActiveQrcodeTableItem>>>('/api/active_qrcode/list', {
      params: {
        page,
        page_size: pageSize,
      },
    });
    return res.data.data;
  }

  async getDetail(id: number) {
    const res = await request.get<IResponse<IActiveQrcodePostObj>>('/api/active_qrcode/detail', {
      params: {
        id,
      },
    });
    return res.data.data;
  }

  async postAdd(item: IActiveQrcodePostObj) {
    const res = await request.post('/api/active_qrcode/add', {
      ...item,
    });
    return res.data;
  }

  async postUpdate(item: IActiveQrcodePostObj) {
    const res = await request.post('/api/active_qrcode/update', {
      ...item,
    });
    return res.data;
  }

  async postDelete(id: number) {
    const res = await request.post('/api/active_qrcode/delete', {
      id,
    });
    return res.data;
  }
}
