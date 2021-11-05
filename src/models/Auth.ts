export enum EAuthAccountPlatformId {
  ELE = 1,
  MEITUAN_UNION,
  MEITUAN_DIST,
}

export interface IAuthAccount {
  appKey: string;
  appSecret: string;
  id: number;
  name: string;
  platformId: EAuthAccountPlatformId;
  platformName: string;
  extraConfig?: Record<string, any>;
}
