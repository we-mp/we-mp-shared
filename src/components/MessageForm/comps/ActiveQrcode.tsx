import { form } from '@cool/cool-ui';
import React, { useMemo } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { IActiveQrcodeTableItem } from '../../../models/ActiveQrcode';

function ActiveQrcode({
  isPreview,
  planList,
  item,
  itemIdx,
  onPutItem,
}: {
  isPreview: boolean;
  planList: IActiveQrcodeTableItem[];
  item: Wechat.Message.IMessageActiveQrcodeItem;
  itemIdx: number;
  onPutItem: (itemIdx: number, item: Wechat.Message.IMessageItem) => void;
}) {
  const current = useMemo(() => {
    const findItem = planList.find((findItem) => findItem.id === item.data.id);
    if (findItem) {
      return {
        label: findItem.name,
        value: findItem.id,
      };
    }
    return {
      label: item.data.name,
      value: item.data.id,
    };
  }, [planList, item]);

  return (
    <form.Article label="活码计划">
      <form.Select
        placeholder="请选择活码计划"
        isPreview={isPreview}
        style={{ width: '100%' }}
        dataSource={planList.map((item) => ({ label: item.name, value: item.id, images: item.images }))}
        value={current}
        onChange={(value, activeType, selectItem) => {
          onPutItem(itemIdx, {
            ...item,
            data: {
              id: selectItem.value,
              name: selectItem.label,
              images: selectItem.images,
            },
          });
        }}
      />
    </form.Article>
  );
}

export default ActiveQrcode;
