/** 本地图片素材 */
export interface IMediaImageItem {
  /** 素材id */
  id: number;
  /** 素材名称 */
  name: string;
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
