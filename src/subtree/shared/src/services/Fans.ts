import request from '@/libs/request';
import { IFansItem, IFansMessageItem } from '../models/Fans';

export default class {
  async syncFans(officialIds: number[]) {
    const res = await request.post('/api/fans/sync_by_official', {
      officialIds,
    });
    return res.data;
  }

  async getList(officialId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 10;
    const res = await request.post<IResponse<IFansItem>>('/api/fans/page', {
      page: nextPage,
      pageSize: nextPageSize,
      officialId,
    });
    return res.data;
  }

  async addTag(officialId: number, targetId: number, tagIds: number[]) {
    const res = await request.post('/api/fans/batch/add_tag', {
      officialId,
      targetIds: [targetId],
      tagIds,
    });
    return res.data;
  }

  async batchAddTag(officialId: number, targetIds: number[], tagIds: number[]) {
    const res = await request.post('/api/fans/batch/add_tag', {
      officialId,
      targetIds,
      tagIds,
    });
    return res.data;
  }

  async deleteTag(officialId: number, targetId: number, tagIds: number[]) {
    const res = await request.put('/api/fans/batch/delete_tag', {
      officialId,
      targetIds: [targetId],
      tagIds,
    });
    return res.data;
  }

  async batchDeleteTag(officialId: number, targetIds: number[], tagIds: number[]) {
    const res = await request.put('/api/fans/batch/delete_tag', {
      officialId,
      targetIds,
      tagIds,
    });
    return res.data;
  }

  async updateTag(
    officialId: number,
    infoList: Array<{
      newTagId: number[];
      oldTagId: number[];
      fansId: number;
    }>,
  ) {
    const res = await request.put('/api/fans/batch/update_tag', {
      officialId,
      infoList,
    });
    return res.data;
  }


  async getMessageList(officialAccountId: number, page = 0, extraOptions: { pageSize?: number } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 30;
    const res = await request.get<IResponse<IPage<IFansMessageItem>>>(
      `/api/fans_message/page/info/${officialAccountId}`,
      {
        params: {
          page: nextPage,
          page_size: nextPageSize,
        },
      },
    );
    return res.data;
  }

  async getMessageChatList(
    officialAccountId: number,
    fansId: number,
    page = 0,
    extraOptions: { pageSize?: number } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 50;
    const res = await request.get<IResponse<IPage<Wechat.Message.IMessageItem>>>('/api/fans_message/page/chat', {
      params: {
        oid: officialAccountId,
        fans_id: fansId,
        page: nextPage,
        page_size: nextPageSize,
      },
    });
    return res.data;
  }

  async setMessageChatRead(officialAccountId: number, fansId: number) {
    const res = await request.put('/api/fans_message/read', {
      fansId,
      officialId: officialAccountId,
    });
    return res.data;
  }


  async replyMessageChat(officialAccountId: number, fansId: number, message: Wechat.Message.IMessageItem) {
    const res = await request.put('/api/fans_message/reply', {
      fansId,
      officialId: officialAccountId,
      ...message,
    });
    return res.data;
  }
}
