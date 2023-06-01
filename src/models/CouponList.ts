/* eslint-disable @typescript-eslint/indent */
export interface ICardCouponItem {
  id: number;
  cardId:number;
  cardType:string,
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
    cardId:number;
    title: string;
    brandName: string;
    logoUrl: string;
  };
}
