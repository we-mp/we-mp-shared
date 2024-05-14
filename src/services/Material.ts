import request from '@/libs/request';

type IRequestConfig = Parameters<(typeof request)['post']>[2];

export interface IMaterialUploadReq {}

export interface IMaterialIaImageLocalListReq {
  page: string | number;

  page_size: string | number;
}
export type IMaterialIaImageLocalListRes = undefined;
export interface IMaterialIaImageLocalUploadReq {}
export type IMaterialIaImageLocalUploadRes = undefined;
export interface IMaterialIaImageMpListReq {
  mpId: string | number;
}
export type IMaterialIaImageMpListRes = undefined;
export interface IMaterialOfficialsFindCommonReq {
  targetOfficialAccountIds?: number[];
}

export interface IMaterialPermanentBeforehandReq {
  officialIds?: number[];

  msgList?: Array<{
    msgType?: string;

    data?: {};
  }>;
}

export interface IMaterialNewsDeleteReq {
  mid?: string;

  officialId?: number;
}

export interface IMaterialNewsSyncWxReq {
  officialId?: number;
}

export interface IMaterialNewsSyncOtherOfficialReq {}

export interface IMaterialNewsSyncOtherOfficialReq {
  fileKey?: string;

  originalOfficialID?: number;

  targetOfficialID?: number[];
}

export interface IMaterialNewsCommonReq {
  targetOfficialIds?: number[];
}

export interface IMaterialTformImageOldNameReq {
  id?: number;

  oldName?: string;
}

export interface IMaterialInsertReq {
  type: string;

  name: string;

  text?: {
    content?: string;
  };

  image?: {
    link: string;
  };

  video?: {
    link: string;
  };

  miniProgram?: {
    appid: string;

    pagePath?: string;

    title?: string;

    imgUrl?: string;

    appIcon?: string;

    appName?: string;

    username?: string;
  };

  link?: {
    title?: string;

    link: string;

    imgUrl?: string;

    desc?: string;
  };

  audio?: {
    link: string;
  };
}

export interface IMaterialInsertRes {
  id?: number;
}

export interface IMaterialDeleteReq {
  ids: number[];

  type: string;
}

export interface IMaterialUpdateReq {
  id: number;

  type: string;

  name: string;

  text?: {
    content: string;
  };

  image?: {
    link: string;
  };

  video?: {
    link: string;
  };

  miniProgram?: {
    appid: string;

    pagePath?: string;

    title?: string;

    imgUrl?: string;

    appIcon?: string;

    appName?: string;

    username?: string;
  };

  link?: {
    title?: string;

    link: string;

    imgUrl?: string;

    desc?: string;
  };

  audio?: {
    link: string;
  };
}

export interface IMaterialListReq {
  page: number;

  pageSize: number;

  type: string;

  name?: string;
}

export interface IMaterialListRes {
  list?: Array<{
    id?: number;

    type?: string;

    name?: string;

    text?: {
      content?: string;
    };

    image?: {
      link?: string;
    };

    video?: {
      link?: string;
    };

    miniProgram?: {
      appid?: string;

      pagePath?: string;

      title?: string;

      imgUrl?: string;

      appIcon?: string;

      appName?: string;

      username?: string;
    };

    link?: {
      title?: string;

      link?: string;

      imgUrl?: string;

      desc?: string;
    };

    audio?: {
      link?: string;
    };
  }>;

  page?: number;

  pageSize?: number;

  total?: number;

  last?: boolean;
}

export interface IMaterialInfoReq {
  id: number;

  type: string;
}
export type IMaterialInfoRes = undefined;

/**
 * @addTime 2021/02/08 17:54:37
 * @upTime 2024/04/17 15:51:43
 *
 */
const MaterialService = {
  /** 素材上传七牛 */
  async Upload(body: IMaterialUploadReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/platform_material/upload`, body, config);
    return res.data.data;
  },
  /** 获取本地图片素材列表 */
  async IaImageLocalList(
    body: IMaterialIaImageLocalListReq,
    config?: IRequestConfig,
  ): Promise<IMaterialIaImageLocalListRes> {
    const res = await request.get<{ data: IMaterialIaImageLocalListRes }>(`/api/media/image/local/list`, {
      params: { ...body, ...(config?.params || {}) },
      ...(config || {}),
    });
    return res.data.data;
  },
  /** 上传本地图片素材 */
  async IaImageLocalUpload(
    body: IMaterialIaImageLocalUploadReq,
    config?: IRequestConfig,
  ): Promise<IMaterialIaImageLocalUploadRes> {
    const res = await request.post<{ data: IMaterialIaImageLocalUploadRes }>(
      `/api/media/image/local/upload`,
      body,
      config,
    );
    return res.data.data;
  },
  /** 获取公众号图片素材列表 */
  async IaImageMpList(body: IMaterialIaImageMpListReq, config?: IRequestConfig): Promise<IMaterialIaImageMpListRes> {
    const res = await request.get<{ data: IMaterialIaImageMpListRes }>(`/api/media/image/mp/list/${body.mpId}`, {
      params: { ...body, ...(config?.params || {}) },
      ...(config || {}),
    });
    return res.data.data;
  },
  /** 多公众号共同素材 */
  async OfficialsFindCommon(body: IMaterialOfficialsFindCommonReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/officials/find_common`, body, config);
    return res.data.data;
  },
  /** 提前处理永久图片素材 */
  async PermanentBeforehand(body: IMaterialPermanentBeforehandReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/permanent/beforehand`, body, config);
    return res.data.data;
  },
  /** 删除图文 */
  async NewsDelete(body: IMaterialNewsDeleteReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/news/delete`, body, config);
    return res.data.data;
  },
  /** 从微信同步图文素材 */
  async NewsSyncWx(body: IMaterialNewsSyncWxReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/news/sync_wx`, body, config);
    return res.data.data;
  },
  /** 同步素材到其他公众号 */
  async NewsSyncOtherOfficial(body: IMaterialNewsSyncOtherOfficialReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/news/sync/other_official`, body, config);
    return res.data.data;
  },
  /** 同步素材到其他公众号 */
  async NewsSyncOtherOfficial(body: IMaterialNewsSyncOtherOfficialReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/news/sync/other_official`, body, config);
    return res.data.data;
  },
  /** 找到共同素材 */
  async NewsCommon(body: IMaterialNewsCommonReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/material/news/common`, body, config);
    return res.data.data;
  },
  /** 修改oldname */
  async TformImageOldName(body: IMaterialTformImageOldNameReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/platform_image/old_name`, body, config);
    return res.data.data;
  },
  /** 素材库-添加素材 */
  async Insert(body: IMaterialInsertReq, config?: IRequestConfig): Promise<IMaterialInsertRes> {
    const res = await request.post<{ data: IMaterialInsertRes }>(`/api/platform_material/insert`, body, config);
    return res.data.data;
  },
  /** 素材库-删除素材 */
  async Delete(body: IMaterialDeleteReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/platform_material/delete`, body, config);
    return res.data.data;
  },
  /** 素材库-更新素材 */
  async Update(body: IMaterialUpdateReq, config?: IRequestConfig): Promise<undefined> {
    const res = await request.post<{ data: undefined }>(`/api/platform_material/update`, body, config);
    return res.data.data;
  },
  /** 素材库-素材列表 */
  async List(body: IMaterialListReq, config?: IRequestConfig): Promise<IMaterialListRes> {
    const res = await request.post<{ data: IMaterialListRes }>(`/api/platform_material/list`, body, config);
    return res.data.data;
  },
  /** 素材库-素材详情 */
  async Info(body: IMaterialInfoReq, config?: IRequestConfig): Promise<IMaterialInfoRes> {
    const res = await request.post<{ data: IMaterialInfoRes }>(`/api/platform_material/info`, body, config);
    return res.data.data;
  },
};

export default MaterialService;
