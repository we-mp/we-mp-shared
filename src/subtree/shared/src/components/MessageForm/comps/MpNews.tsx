import { Button } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';

type IMessageItem = Wechat.Message.IMessageMpNewsItem;

export default ({
  isPreview,
  onChooseMpNews,
}: PropsWithChildren<{
  isPreview: boolean;
  onChooseMpNews: () => void;
}>) => {
  return (
    <>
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
