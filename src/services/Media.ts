import request from '@/libs/request';
import { IMediaImageItem, IMediaImageResData } from '../models/Media';

export default class {
  async getLocalImageList(
    page = 0,
    extraOptions: {
      pageSize?: number;
    } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IMediaImageResData>>('/api/platform_image/find_page', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    return res.data;
  }

  async postLocalImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    const res = await request.post<IResponse<IMediaImageItem>>('/api/platform_image/insert', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  }

  async getOfficialImageList(
    mpId: number,
    page = 0,
    extraOptions: {
      pageSize?: number;
    } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.get<IResponse<IMediaImageResData>>(`/api/media/image/mp/list/${mpId}`, {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    return res.data;
  }

  async checkOfficialImage(targetOfficialAccountIds: number[], messageList: Wechat.Message.IMessageItem[]) {
    const res = await request.put('/api/material/permanent/beforehand', {
      officialIds: targetOfficialAccountIds,
      msgList: messageList,
    });
    return res.data;
  }
}
