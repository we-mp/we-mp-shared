/* eslint-disable @typescript-eslint/indent */
import request from '@/libs/request';
import { ICardCouponItem, IRelactiveItem } from '../models/CouponList';
import LinkOfficial from '@/subtree/shared/src/services/LinkOfficial';
const LinkOfficialService = new LinkOfficial();
class CouponList {
  async get({ officialId }: { officialId: number }) {
    const res = await request.post<IResponse<{ list: ICardCouponItem[] }>>('/api/card/page', {
      officialId,
      pageSize: 99,
    });
    const list: ICardCouponItem[] = res.data.data.list.map((item) => {
      const card = item.card.member_card.base_info;
      return {
        ...item,
        data: {
          id: item.id,
          cardId: item.cardId,
          title: card.title,
          brandName: card.brand_name,
          logoUrl: card.logo_url,
          label: card.title,
          type: 'single',
        },
      };
    });
    return {
      type: 'single',
      list,
    };
  }
  async relate({ officialId }: { officialId: number }) {
    const res = await request.post<IResponse<{ list: IRelactiveItem[] }>>('/api/card_template/relate/page', {
      page: 1,
      pageSize: 99,
    });

    const list: IRelactiveItem[] = res.data.data.list.map((item) => {
      const card = item.cardRelateInfo.find((v) => v.officialInfo.id === officialId) || {
        title: 'xxxx',
        brandName: 'xxx',
        logoUrl: '',
        cardId: '',
      };
      return {
        ...item,
        data: {
          id: item.id,
          cardId: card.cardId,
          title: card.title,
          brandName: card.brandName,
          logoUrl: card.logoUrl,
          label: item.title,
          type: 'multi',
        },
      };
    });
    return {
      type: 'multi',
      list,
    };
  }
  async checkAndGetList({ officialId }: { officialId: number }) {
    const checkRes = await LinkOfficialService.check(officialId);
    if (checkRes.data.isMaster) {
      return await this.relate({ officialId });
    } else {
      return await this.get({ officialId });
    }
  }
}

export default CouponList;

export const CouponListService = new CouponList();
