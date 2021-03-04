import Img from '@icedesign/img';
import { Button } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';

// Comps
import { ImageManagerApi } from '../../ImageManager';
import { IOfficeAccountItem } from '../../../models/OfficialAccount';

type IMessageItem = Wechat.Message.IMessageImageItem;

export default ({
  item,
  itemIdx,
  isEditing,
  officialAccountList,
  putMessage,
}: PropsWithChildren<{
  itemIdx: number;
  isEditing: boolean;
  item: IMessageItem;
  officialAccountList: IOfficeAccountItem[];
  putMessage: <T extends IMessageItem>(itemIdx: number, item: T) => void;
}>) => {
  function upload() {
    const { close } = ImageManagerApi({
      officialAccountList,
      onItemTap(e, type) {
        putMessage<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            imageUrl: e.url,
            mediaId: e.id,
            type,
          },
        });
        close();
      },
    });
  }

  return (
    <>
      {item.data.imageUrl && (
        <Img
          width={550}
          height={200}
          src={item.data.imageUrl}
          type="contain"
          shape="rounded"
          style={{ background: '#f7f8f9', margin: '10px 0' }}
        />
      )}

      {isEditing && <Button onClick={upload}>点击选择图片</Button>}
    </>
  );
};
