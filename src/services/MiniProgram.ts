/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { IMiniProgramCheckResult, IMiniProgramUseOriginal } from '../models/MiniProgram';
import { IOfficeAccountList } from '../models/OfficialAccount';

export default class {
  async sync(targetOfficialIds: number[]) {
    const res = await request.post('/api/mini_program/sync', {
      targetOfficialIds,
    });
    return res.data;
  }

  async syncAll() {
    const list = await request.get<IResponse<IOfficeAccountList>>('/api/official_account/find?page=0&page_size=999');

    const targetOfficialIds = list.data.data.list.map((item) => item.id);

    const res = await request.post('/api/mini_program/sync', {
      targetOfficialIds,
    });
    return res.data;
  }

  async checkMessage(officialIds: number[], messageList: Wechat.Message.IMessageItem[]) {
    const res = await request.post<IResponse<IMiniProgramCheckResult>>('/api/mini_program/check_msg', {
      officialIds,
      items: messageList,
    });
    return res.data;
  }

  async getUseList(officialId: number, original?: IMiniProgramUseOriginal, planIds?: number[]) {
    const res = await request.post<
      IResponse<{
        appids: string[];
      }>
    >('/api/mini_program/using/list/official', {
      officialId,
      original,
      ids: planIds,
    });
    return res.data;
  }

  async checkCopy(officialIds: number[], appids: string[]) {
    const res = await request.post<IResponse<IMiniProgramCheckResult>>('/api/mini_program/check', {
      officialIds,
      appids,
    });
    return res.data;
  }

  async link(officialId: number, appid: string) {
    const res = await request.post('/api/mini_program/bind', {
      officialId,
      appid,
    });
    return res.data;
  }
}
