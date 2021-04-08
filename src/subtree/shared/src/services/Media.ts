import request from '@/libs/request';
import { IMaterialGraphicInfo, IMediaImageItem, IMediaImageResData } from '../models/Media';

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

  async getGraphicList(officialAccountId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 12;
    const res = await request.get<IResponse<IPage<IMaterialGraphicInfo>>>(
      `/api/material/page/news/${officialAccountId}`,
      {
        params: {
          page: nextPage,
          page_size: nextPageSize,
        },
      },
    );

    const list: Wechat.Message.IMessageMpNewsItem[] = res.data.data.list.map((item) => {
      const articles = item.items.map((itemItem) => ({
        type: 'official',
        mediaId: itemItem.id,
        title: itemItem.title,
        description: itemItem.digest,
        picUrl: itemItem.thumbMediaUrl,
      }));
      return {
        avatar: '',
        nickname: '',
        isMine: true,
        id: item.mediaId,
        msgType: 'mpNews',
        updateTime: item.items[0].updateTime,
        data: {
          articles,
        },
      };
    });

    return {
      ...res.data.data,
      list,
    };
  }

  async previewGraphic({
    officialAccountId,
    mediaId,
    wechatId,
  }: {
    officialAccountId: number;
    mediaId: string;
    wechatId: string;
  }) {
    const res = await request.post('/api/message/preview', {
      oid: officialAccountId,
      mid: mediaId,
      msgType: 'news',
      isName: true,
      toUser: wechatId,
    });
    return res.data;
  }

  async deleteGraphic(officialAccountId: number, mediaId: string) {
    const res = await request.put('/api/material/news/delete', {
      officialId: officialAccountId,
      mid: mediaId,
    });
    return res.data;
  }
}
