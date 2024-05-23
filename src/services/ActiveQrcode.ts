import request from '@/libs/request';
import {
  IActiveQrcodeDataDetailItem,
  IActiveQrcodeDataItem,
  IActiveQrcodePostObj,
  IActiveQrcodeTableItem,
} from '@/subtree/shared/src/models/ActiveQrcode';

export default class {
  async getList(page: number, pageSize: number, groupId?: number, search?: object) {
    const res = await request.get<IResponse<IPage<IActiveQrcodeTableItem>>>('/api/active_qrcode/list', {
      params: {
        page,
        page_size: pageSize,
        groupId: groupId,
        ...search,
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

  async batchDelete(payload: { ids: number[] }) {
    const res = await request.post('/api/active_qrcode/batch/delete', payload);
    return res.data.data;
  }

  async getData(payload: { planId: number; start: number; end: number }) {
    const res = await request.post<IResponse<{ list: IActiveQrcodeDataItem[] }>>(
      '/api/active_qrcode/report/plan',
      payload,
    );
    return res.data.data;
  }

  async getDataDetail(payload: { planId: number; date: number }) {
    const res = await request.post<IResponse<{ list: IActiveQrcodeDataDetailItem[] }>>(
      '/api/active_qrcode/report/image',
      payload,
    );
    return res.data.data;
  }

  async getDataWithFirstDetail(payload: { planId: number; start: number; end: number }) {
    const res = await request.post<IResponse<{ list: IActiveQrcodeDataItem[] }>>(
      '/api/active_qrcode/report/plan',
      payload,
    );

    const list: Array<
      IActiveQrcodeDataItem & { id: string; children: Array<Partial<IActiveQrcodeDataDetailItem> & { id: string }> }
    > = [];

    for (let i = 0, len = res.data.data.list.length; i < len; i += 1) {
      const item = res.data.data.list[i];
      const isFirst = i === 0;
      let detailRes: { list: IActiveQrcodeDataDetailItem[] } = { list: [] };
      if (isFirst) {
        const firstDetailRes = await request.post<IResponse<{ list: IActiveQrcodeDataDetailItem[] }>>(
          '/api/active_qrcode/report/image',
          { planId: payload.planId, date: item.date },
        );
        detailRes = firstDetailRes.data.data;
      }

      const parentId = `${item.date}-parent`;
      list.push({
        ...item,
        id: parentId,
        children: isFirst
          ? detailRes.list.map((detailItem) => ({ ...detailItem, id: `${item.date}-child-${detailItem.linkKey}` }))
          : [{ id: `${item.date}-child` }],
      });
    }
    return { list };
  }

  async GroupList(payload: {}) {
    const res = await request.post<IResponse<{ list: Array<{ id: number; name: string }> }>>(
      '/api/active_qrcode/group/list',
      payload,
    );
    return res.data.data;
  }
  async GroupAdd(payload: { name: string }) {
    const res = await request.post<IResponse<{}>>('/api/active_qrcode/group/add', payload);
    return res.data.data;
  }
  async GroupDelete(payload: { id: number }) {
    const res = await request.post<IResponse<{}>>('/api/active_qrcode/group/delete', payload);
    return res.data.data;
  }
  async GroupUpdate(payload: { id: number; name: string }) {
    const res = await request.post<IResponse<{}>>('/api/active_qrcode/group/update', payload);
    return res.data.data;
  }
  async GroupMove(payload: { groupId: number; planIds: number[] }) {
    const res = await request.post<IResponse<{}>>('/api/active_qrcode/group/addPlan', payload);
    return res.data.data;
  }
  async GetMemberClearQrcode(payload: { id: number; appId: string }) {
    const res = await request.post<IResponse<{ url: string; callback: string }>>(
      '/api/active_qrcode/clean/get',
      payload,
    );
    return res.data.data;
  }
  async GetMemberClearResult(payload: { code: string }) {
    const res = await request.get<IResponse<{ ok: boolean }>>('/api/active_qrcode/clean/check', {
      params: payload,
    });
    return res.data.data;
  }
  async GetPlanDataList(payload: { planIds: number[]; start: number; end: number }) {
    const res = await request.post('/api/active_qrcode/data/plans', payload);
    return res.data.data;
  }
}
