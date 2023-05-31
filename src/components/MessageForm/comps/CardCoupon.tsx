import { form } from '@cool/cool-ui';
import React, { useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';

function CardCoupon({
  isPreview,
  couponList = [],
  item,
  itemIdx,
  onPutItem,
}: {
  isPreview: boolean;
  couponList: any[];
  item?: any;
  itemIdx: number;
  onPutItem: (itemIdx: number, item: Wechat.Message.IMessageItem) => void;
}) {
  const [selectItem, setSelectItem] = useState(() => {
    if (item.data.couponId) {
      const t = couponList.find((v) => v.id === item.data.couponId) || {};
      return {
        label: t.data.title,
        value: t.id,
      };
    }
    return {};
  });
  return (
    <>
      <form.Article label="卡券">
        <form.Select
          placeholder="请选择卡券"
          isPreview={isPreview}
          style={{ width: '100%' }}
          dataSource={couponList?.map((item) => ({
            label: item.data.title,
            value: item.id,
          }))}
          value={selectItem}
          onChange={(value, activeType, selectItem) => {
            setSelectItem(selectItem);
            const conponItem = couponList?.find((v) => v.id === value);
            onPutItem(itemIdx, {
              ...item,
              data: {
                couponId: conponItem.id,
                content: '',
                ...conponItem?.data,
              },
            });
          }}
        />
      </form.Article>
    </>
  );
}

export default CardCoupon;
