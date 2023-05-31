/* eslint-disable @typescript-eslint/indent */
export interface ICardCouponItem {
  id: number;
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
    title: string;
    brandName: string;
    logoUrl: string;
  };
}
