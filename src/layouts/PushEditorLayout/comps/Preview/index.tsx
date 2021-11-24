import { Wechat } from 'wechat-mp-specs/typings/message';

import { message, Window } from 'we-chat-mp-ui';
import React from 'react';

export default ({
  title,
  avatar,
  messageList = [],
}: {
  title?: string;
  avatar?: string;
  messageList?: Wechat.Message.IMessageItem[];
}) => {
  return (
    <Window width={300 * 0.9} height={560 * 0.9} navigationBarTitle={title}>
      {messageList.map((item, itemIdx) => (
        // eslint-disable-next-line react/no-array-index-key
        <message.Dispatcher item={{ ...item, avatar }} key={itemIdx} />
      ))}
    </Window>
  );
};
