import editorStore from '@/pages/PlanEditor/editorStore';
import React, { useMemo } from 'react';
import { message, Window } from 'we-chat-mp-ui';
import { Wechat } from 'wechat-mp-specs/typings/message';

export default ({ messageList }: { messageList: Wechat.Message.IMessageItem[] }) => {
  const storeState = editorStore.useState();

  const officialAccountInfo = useMemo(() => {
    const defaultInfo = {
      name: '公众号',
      avatar: '',
    };

    if (storeState.targetOfficialAccountState.length <= 0) return defaultInfo;
    const { nickname: name, headImg: avatar } = storeState.targetOfficialAccountState[0];
    return {
      name,
      avatar,
    };
  }, [storeState.targetOfficialAccountState]);

  return (
    <Window width={300 * 0.9} height={560 * 0.9} navigationBarTitle={officialAccountInfo.name}>
      {messageList.map((item, itemIdx) => (
        // eslint-disable-next-line react/no-array-index-key
        <message.Dispatcher item={{ ...item, avatar: officialAccountInfo.avatar }} key={itemIdx} />
      ))}
    </Window>
  );
};
