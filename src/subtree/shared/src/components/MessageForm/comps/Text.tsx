import React, { useContext } from 'react';
import { form } from '@cool/cool-ui';
import { messageFormStoreDispatcher, messageFormStoreState } from '..';

type IMessageItem = Wechat.Message.IMessageTextItem;

const { Input } = form;
export default ({ item, itemIdx }: { itemIdx: number; item: IMessageItem }) => {
  const { isPreview } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  return (
    <form.Article label="文本内容">
      <Input.TextArea
        value={item.data.content}
        placeholder="请输入文本内容"
        isPreview={isPreview}
        autoHeight={{ minRows: 10, maxRows: 20 }}
        className="mt2n"
        style={{
          display: 'block',
          width: '100%',
        }}
        onChange={(content) => {
          onPutItem(itemIdx, {
            ...item,
            data: {
              content,
            },
          });
        }}
      />
    </form.Article>
  );
};
