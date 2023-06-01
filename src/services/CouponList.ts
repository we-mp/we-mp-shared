/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { ICardCouponItem } from '../models/CouponList';

class CouponList {
  async get({ officialId }: { officialId: number }) {
    const res = await request.post<IResponse<{ list: ICardCouponItem[] }>>('/api/card/page', {
      officialId,
      pageSize: 99,
    });

    const { list } = res.data.data;
    return list.map((item) => {
      const card = item.card.member_card.base_info;
      return {
        ...item,
        data: {
          id: item.id,
          cardId: item.cardId,
          title: card.title,
          brandName: card.brand_name,
          logoUrl: card.logo_url,
        },
      };
    });
  }
}

export default CouponList;

export const CouponListService = new CouponList();
