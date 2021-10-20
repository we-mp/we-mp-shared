export interface IMaterialLinkItem {
  id: number;
  linkUrl: string;
  name: string;
  /** 短链地址 */
  sendUrl: string;
}

export type IMaterialLinkListResData = IResponse<{
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: IMaterialLinkItem[];
}>;
