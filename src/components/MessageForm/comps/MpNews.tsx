import { Button } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';
import { message } from 'we-chat-mp-ui';

type IMessageItem = Wechat.Message.IMessageMpNewsItem;

export default ({
  item,
  isPreview,
  onChooseMpNews,
}: PropsWithChildren<{
  item: IMessageItem;
  isPreview: boolean;
  onChooseMpNews: () => void;
}>) => {
  return (
    <>
      {item.data.mediaId && <message.Dispatcher item={item} />}
      <Button
        style={{
          display: isPreview ? 'none' : 'block',
        }}
        onClick={onChooseMpNews}
      >
        点击选择图文
      </Button>
    </>
  );
};
