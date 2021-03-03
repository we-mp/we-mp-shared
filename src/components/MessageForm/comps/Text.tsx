import React from 'react';
import { form } from '@cool/cool-ui';

type IMessageItem = Wechat.Message.IMessageTextItem;

const { Input } = form;
export default ({
  item,
  itemIdx,
  isEditing,
  putMessage,
}: {
  itemIdx: number;
  isEditing: boolean;
  item: IMessageItem;
  putMessage: <T extends IMessageItem>(itemIdx: number, item: T) => void;
}) => {
  return (
    <form.Article label="文本内容">
      <Input.TextArea
        value={item.data.content}
        placeholder="请输入文本内容"
        isPreview={!isEditing}
        autoHeight={{ minRows: 10, maxRows: 20 }}
        className="mt2n"
        style={{
          display: 'block',
          width: '100%',
        }}
        onChange={(content) => {
          putMessage(itemIdx, {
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
