/* eslint-disable @typescript-eslint/indent */
export interface ICardCouponItem {
  id: number;
  cardId: number;
  cardType: string;
  card: {
    member_card: {
      base_info: {
        title: string;
        brand_name: string;
        logo_url: string;
      };
    };
  };
  data: {
    id: number;
    cardId: number;
    title: string;
    brandName: string;
    logoUrl: string;
    label: string;
    type: string;
  };
}
export interface IRelactiveItem {
  id?: number;
  title: string;
  cardRelateInfo: ICardRelateInfoItem[];
  officialCards: {
    officialId: number;
    cid: number;
  }[];
}
export interface ICardRelateInfoItem {
  brandName: string;
  cardId: string;
  cardType: string;
  description: string;
  id: number;
  logoUrl: string;
  title: string;
  officialInfo: { id: number; nickname: string; avatar: string };
}
