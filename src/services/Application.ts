import request from '@/libs/request';
import {
  IApplicationInfo,
  IApplicationItem,
  IApplicationItemInfo,
  ISystemApplicationItem,
} from '@/subtree/shared/src/models/Application';

const isDev = process.env.NODE_ENV === 'development';

export default class {
  async getSystemList(page = 0, extraOptions: { pageSize?: number; excludeName?: string[] } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 12;
    const excludeName = extraOptions.excludeName ?? [];

    const res = await request.get<IResponse<IPage<ISystemApplicationItem>>>('/api/application/sys/list', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });

    const filterList = res.data.data.list.filter((item) => excludeName.indexOf(item.name) < 0);

    return {
      ...res.data,
      data: {
        ...res.data.data,
        list: filterList,
        total: res.data.data.total - (res.data.data.list.length - filterList.length),
      },
    };
  }

  async addSystemItem(systemId: number) {
    const res = await request.post('/api/application/create', {
      systemId,
    });
    return res.data;
  }

  async getList(page = 0, extraOptions: { pageSize?: number; excludeName?: string[] } = {}) {
    const nextPage = page;
    const nextPageSize = extraOptions.pageSize ?? 12;
    const excludeName = extraOptions.excludeName ?? [];

    const res = await request.get<IResponse<IPage<IApplicationItem>>>('/api/application/list', {
      params: {
        page: nextPage,
        page_size: nextPageSize,
      },
    });

    const filterList = res.data.data.list.filter((item) => excludeName.indexOf(item.name) < 0);

    return {
      ...res.data,
      data: {
        ...res.data.data,
        list: filterList,
        total: res.data.data.total - (res.data.data.list.length - filterList.length),
      },
    };
  }

  async restart(id: number) {
    const res = await request.put(`/api/application/start/${id}`);
    return res.data;
  }

  async stop(id: number) {
    const res = await request.put(`/api/application/stop/${id}`);
    return res.data;
  }

  async getInfo(id: number) {
    const res = await request.get<IResponse<IApplicationInfo>>(`/api/application/get/${id}`);

    // TODO: 临时修改  线上拍一拍地址
    if (res.data.data.managerUrl.indexOf('fans-active.isairdrop.top') > -1) {
      res.data.data.settingUrl = res.data.data.managerUrl;
      res.data.data.managerUrl = '';
    }

    // 本地修改拍一拍管理地址
    if (res.data.data.managerUrl.indexOf('promote-active-dev.isairdrop.top') > -1) {
      res.data.data.settingUrl = res.data.data.managerUrl;
      if (isDev) {
        res.data.data.settingUrl = res.data.data.managerUrl.replace(
          'https://promote-active-dev.isairdrop.top/setting',
          'http://localhost:3077/setting',
        );
      }

      res.data.data.managerUrl = '';
    }

    // 自动打标应用本地跳转管理地址修改
    if (res.data.data.managerUrl.indexOf('auto-tag-dev.cpshelp.cn') > -1) {
      if (isDev) {
        res.data.data.managerUrl = res.data.data.managerUrl.replace(
          'https://auto-tag-dev.cpshelp.cn',
          'http://localhost:3083',
        );
      }
    }

    // 延时回复应用本地跳转管理地址修改
    if (res.data.data.managerUrl.indexOf('delayer-reply-dev.cpshelp.cn') > -1) {
      if (isDev) {
        res.data.data.managerUrl = res.data.data.managerUrl.replace(
          'https://delayer-reply-dev.cpshelp.cn',
          'http://localhost:3084',
        );
      }
    }

    // 域名报警应用本地跳转管理地址修改
    if (res.data.data.managerUrl.indexOf('domain-check-dev.cpshelp.cn') > -1) {
      if (isDev) {
        res.data.data.managerUrl = res.data.data.managerUrl.replace(
          'https://domain-check-dev.cpshelp.cn',
          'http://localhost:3085',
        );
      }
    }

    return res.data;
  }

  async updateConfig(payload: { id: number; officialIds: number[] }) {
    const res = await request.post('/api/application/update_conf', payload);
    return res.data;
  }

  async getItemInfo() {
    const res = await request.get<IResponse<IApplicationItemInfo>>('/api/application/info');
    return res.data;
  }
}
