/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { IFansItem, IFansMessageItem } from '../models/Fans';

export enum EGetFansListSearchCode {
  ID = 1,
  OpenId = 3,
  Nickname = 4,
  Sex = 5,
  City = 6,
  Province = 7,
  Country = 8,
  SubscribeTime = 10,
  TagIdList = 14,
  SubscribeScene = 15,
}

export enum EGetFansListSortCode {
  ID = 1,
  Subscribe,
  Openid,
  Nickname,
  Sex,
  City,
  Province,
  Country,
  HeadImgUrl,
  SubscribeTime,
  Unionid,
  Remark,
  GroupID,
  TagIdList,
  SubscribeScene,
  QrScene,
  QrSceneStr,
  LastTime,
  State,
}

export type IGetFansListSearchInfos = Array<
  | { msg: string; code: EGetFansListSearchCode }
  | { code: EGetFansListSearchCode.SubscribeTime; startTime: number; endTime: number; msg: string }
  | IGetFansListSearchTagIds
>;

export interface IGetFansListSearchTagIds {
  code: EGetFansListSearchCode.TagIdList;
  msg: string;
  isContain: boolean;
  tagIds: number[];
}

const sortKeyToSortCode = (sortKey: string) => {
  return {
    lastTime: EGetFansListSortCode.LastTime,
    subscribeTime: EGetFansListSortCode.SubscribeTime,
  }[sortKey];
};

export default class {
  async syncFans(officialIds: number[]) {
    const res = await request.post('/api/fans/sync_by_official', {
      officialIds,
    });
    return res.data;
  }

  async getList(
    officialId: number,
    page = 0,
    {
      pageSize,
      sort,
      filter,
      ...extraOptions
    }: {
      pageSize?: number;
      searchInfos?: IGetFansListSearchInfos;
      sortCode?: EGetFansListSortCode;
      isAsc?: boolean;
      isTag?: boolean;
      sort?: { [key: string]: 'asc' | 'desc' };
      filter?: {
        followTime: {
          start: number;
          end: number;
        };
      };
    } = {},
  ) {
    let sortCode = extraOptions.sortCode ?? EGetFansListSortCode.SubscribeTime;
    let isAsc = extraOptions.isAsc ?? false;
    const isTag = extraOptions.isTag ?? false;
    const searchInfos = [...(extraOptions.searchInfos ?? [])];

    if (sort) {
      const key = Object.keys(sort)[0];
      isAsc = sort[key] === 'asc';
      sortCode = sortKeyToSortCode(key) ?? sortCode;
    }

    if (filter) {
      if (filter.followTime.start) {
        searchInfos.push({
          code: EGetFansListSearchCode.SubscribeTime,
          startTime: filter.followTime.start / 1000,
          endTime: filter.followTime.end / 1000,
          msg: '',
        });
      }
    }

    const res = await request.post<IResponse<IFansItem>>('/api/fans/page', {
      page,
      pageSize: pageSize ?? 10,
      officialId,
      searchInfos,
      sortCode,
      isAsc,
      isTag,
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
    const currentTime = +new Date();
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 30;
    const res = await request.get<
      IResponse<
        IPage<{
          id: number;
          name: string;
          lastTime: number;
          unreadNum: number;
          headImgUrl: string;
          msg: Wechat.Message.IMessageItem;
        }>
      >
    >(`/api/fans_message/page/info/${officialAccountId}`, {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });

    const result: IResponse<IPage<IFansMessageItem>> = {
      ...res.data,
      data: {
        ...res.data.data,
        list: [],
      },
    };

    // TODO 让后端同学处理

    // STEP: 转成合适的格式
    res.data.data.list.forEach((item) => {
      result.data.list.push({
        id: item.id,
        key: item.id + currentTime, // 避免相同key
        name: item.name,
        lastTime: item.lastTime,
        unreadNum: item.unreadNum,
        headImgUrl: item.headImgUrl,
        lastMsg: {
          avatar: '',
          nickname: '',
          id: '-1',
          isMine: false,
          msgType: item.msg ? item.msg.msgType : 'text',
          data: item.msg ? item.msg.data : {},
        },
      });
    });

    return result;
  }

  async getMessageChatList(
    officialAccountId: number,
    fansId: number,
    page = 0,
    extraOptions: { pageSize?: number } = {},
  ) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 50;
    const res = await request.get<
      IResponse<
        IPage<{
          createTime: number;
          msg: Wechat.Message.IMessageItem;
        }>
      >
    >('/api/fans_message/page/chat', {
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
      msg: message,
    });
    return res.data;
  }
}
