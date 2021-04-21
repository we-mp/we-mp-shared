import { Button } from '@cool/cool-ui';
import { message } from 'we-chat-mp-ui';
import React, { PropsWithChildren } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';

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
      {item.data.mediaId && (
        <message.MpNews
          list={item.data.articles}
          style={{
            border: '1px solid #e8e7eb',
            margin: '0 auto',
          }}
        />
      )}
      <Button
        style={{
          display: isPreview ? 'none' : 'block',
        }}
        className="mt1n"
        onClick={onChooseMpNews}
      >
        点击选择图文
      </Button>
    </>
  );
};
