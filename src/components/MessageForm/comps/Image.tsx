import Img from '@icedesign/img';
import { Button } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';

type IMessageItem = Wechat.Message.IMessageImageItem;

export default ({
  item,
  isPreview,
  onChooseImage,
}: PropsWithChildren<{
  item: IMessageItem;
  isPreview: boolean;
  onChooseImage: () => void;
}>) => {
  return (
    <>
      {item.data.imageUrl && (
        <div
          style={{
            background: '#f7f8f9',
            margin: '10px 0',
            width: '100%',
            height: '200px',
            textAlign: 'center',
          }}
        >
          <Img height={200} src={item.data.imageUrl} type="contain" />
        </div>
      )}

      <Button
        style={{
          display: isPreview ? 'none' : 'block',
        }}
        onClick={onChooseImage}
      >
        点击选择图片
      </Button>
    </>
  );
};
