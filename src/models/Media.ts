/** 本地图片素材 */
export interface IMediaImageItem {
  /** 素材id */
  id: number;
  /** 素材名称 */
  name: string;
  /** 素材原始名称 */
  oldName: string;
  /** 素材地址 */
  url: string;
}

/** 本地图片素材列表响应 */
export interface IMediaImageResData {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IMediaImageItem[];
}

export interface IMediaMpNewsInfo {
  fileKey: string;
  items: IMediaMpNewsItem[];
  mediaId: string;
  updateTime: number;
}

/** 图文素材 */
export interface IMediaMpNewsItem {
  articleIndex: number;
  author: string;
  content: string;
  contentSourceUrl: string;
  digest: string;
  id: number;
  showCoverPic: number;
  thumbMediaId: string;
  thumbMediaUrl: string;
  title: string;
  updateTime: number;
}
