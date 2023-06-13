import { form } from '@cool/cool-ui';
import React, { useEffect, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';

function CardCoupon({
  isPreview,
  couponList = [],
  couponType = '',
  item,
  itemIdx,
  onPutItem,
}: {
  isPreview: boolean;
  couponList: any[];
  couponType:string;
  item?: any;
  itemIdx: number;
  onPutItem: (itemIdx: number, item: Wechat.Message.IMessageItem) => void;
}) {
  const [selectItem, setSelectItem] = useState({});
  useEffect(() => {
    if (item.data.id && couponList.length) {
      const t = couponList.find((v) => v.id === item.data.id) || {};
      setSelectItem({
        label: t.data?.label,
        value: t.id,
      });
    }
  }, [item, couponList]);

  return (
    <>
      <form.Article label={couponType === 'multi' ? '关联卡券计划' : '卡券'}>
        <form.Select
          placeholder={`请选择${couponType === 'multi' ? '关联卡券计划' : '卡券'}`}
          isPreview={isPreview}
          style={{ width: '100%' }}
          dataSource={couponList?.map((item) => ({
            label: item.data.label,
            value: item.id,
          }))}
          value={selectItem}
          onChange={(value, activeType, selectItem) => {
            setSelectItem(selectItem);
            const conponItem = couponList?.find((v) => v.id === value);
            onPutItem(itemIdx, {
              ...item,
              data: conponItem?.data,
            });
          }}
        />
      </form.Article>
    </>
  );
}

export default CardCoupon;
