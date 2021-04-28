export interface IMiniProgramCheckItem {
  officialId: number;
  nickname: string;
  headImgUrl: string;
  mini: Array<{
    appid: string;
    nickname: string;
    headImgUrl: string;
  }>;
}

export interface IMiniProgramCheckResult {
  list: IMiniProgramCheckItem[];
  appids: string[];
}

export enum IMiniProgramUseOriginal {
  SUBSCRIBE = 'subscription',
  KEYWORD = 'keyword',
  MENU = 'menu',
}
