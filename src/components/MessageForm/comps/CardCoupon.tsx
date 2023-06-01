import { form } from '@cool/cool-ui';
import React, { useEffect, useState } from 'react';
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
 
  const [selectItem, setSelectItem] = useState({});
  useEffect(()=>{
    if (item.data.id && couponList.length) {
      const t = couponList.find((v) => v.id === item.data.id) || {};
      setSelectItem ({
        label: t.data.title,
        value: t.id,
      })
    }
  },[item,couponList])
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
                id: conponItem.id,
                cardId:conponItem.cardId,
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
