import React, { useContext, useState } from 'react';
import { Button, form } from '@cool/cool-ui';
import { messageFormStoreDispatcher, messageFormStoreState } from '..';
import PopInsert from './PopInsert';

type IMessageItem = Wechat.Message.IMessageTextItem;

const { Input } = form;
export default ({ item, itemIdx }: { itemIdx: number; item: IMessageItem }) => {
  const { isPreview } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const [cursorIdx, setCursorIdx] = useState(item.data.content.length);

  function handleInsert(insertValue: string) {
    onPutItem(itemIdx, {
      ...item,
      data: {
        content: `${item.data.content.slice(0, cursorIdx)}${insertValue}${item.data.content.slice(cursorIdx)}`,
      },
    });
  }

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
        onFocus={() => {
          const activeTextarea = document.activeElement;
          if (!activeTextarea) return;
          activeTextarea.addEventListener(
            'mouseup',
            (e) => {
              const textareaDom = document.activeElement as HTMLTextAreaElement;
              setCursorIdx(textareaDom.selectionStart);
            },
            false,
          );
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', paddingTop: '12px' }}>
        <div style={{ fontSize: '12px', color: '#A2A6AD', marginRight: '12px' }}>点击插入</div>
        <Button.Group size="small">
          <Button>
            <PopInsert onInsert={handleInsert}>链接</PopInsert>
          </Button>
          <Button>
            <PopInsert insertType="miniProgram" onInsert={handleInsert}>
              小程序
            </PopInsert>
          </Button>
        </Button.Group>
      </div>
    </form.Article>
  );
};
