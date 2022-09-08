import request from '@/libs/request';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { IMediaMpNewsInfo, IMediaImageItem, IMediaImageResData } from '../models/Media';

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

  async deleteLocalImage(id: number) {
    const res = await request.delete(`/api/platform_image/${id}`);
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

  async getMpNewsList(officialAccountId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 12;
    const res = await request.post<IResponse<IPage<IMediaMpNewsInfo>>>(
      `/api/material/news/list/${officialAccountId}`,
      {},
      {
        params: {
          page: nextPage,
          page_size: nextPageSize,
        },
      },
    );

    const list: Wechat.Message.IMessageMpNewsItem[] = res.data.data.list.map((item) => {
      const { updateTime, fileKey, items } = item;

      const articles: Wechat.Message.IMessageMpNewsItem['data']['articles'] = items.map((mpNewsItem) => ({
        type: 'official',
        mediaId: mpNewsItem.id,
        title: mpNewsItem.title,
        description: mpNewsItem.digest,
        picUrl: mpNewsItem.thumbMediaUrl,
      }));

      return {
        msgType: 'mpNews',
        updateTime,
        data: {
          mediaId: fileKey,
          articles,
        },
      };
    });

    return {
      ...res.data.data,
      list,
    };
  }

  async syncMpNews(officialAccountId: number) {
    const res = await request.post('/api/material/news/sync_wx', {
      officialId: officialAccountId,
    });
    return res.data;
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

  async postPlatformImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    const res = await request.post<IResponse<IMediaImageItem>>('/api/platform_image/up_img', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  }

  async putImageName(id: number, oldName: string) {
    const res = await request.post('/api/platform_image/old_name', {
      id,
      oldName,
    });
    return res.data;
  }

  async uploadFile(file: File) {
    const formData = new FormData();
    formData.append('material', file);
    const res = await request.post<IResponse<{ link: string }>>('/api/platform_material/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  }
}
