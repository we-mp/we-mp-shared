import { Button, form } from '@cool/cool-ui';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import Emoji from '../../Emoji';

import { messageFormStoreState, messageFormStoreDispatcher, InsertMode } from '../store';

// Comps
import PopInsert from './PopInsert';

type IMessageItem = Wechat.Message.IMessageTextItem;

const { Input } = form;
export default ({
  item,
  itemIdx,
  insertMode,
  maxTextLength,
}: {
  itemIdx: number;
  item: IMessageItem;
  insertMode: InsertMode;
  maxTextLength?: number;
}) => {
  const { isPreview } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const [cursorIdx, setCursorIdx] = useState(0);

  const handleInsert = useCallback(
    (insertValue: string) => {
      let content = insertValue;
      if (item.data.content && item.data.content.length !== 0) {
        content = `${item.data.content.slice(0, cursorIdx)}${insertValue}${item.data.content.slice(cursorIdx)}`;
      }

      onPutItem(itemIdx, {
        ...item,
        data: {
          content,
        },
      });
    },
    [cursorIdx, item, itemIdx, onPutItem],
  );

  const insertVisible = useMemo(() => {
    let visible = true;

    if (isPreview) {
      visible = false;
    }

    if (insertMode.length <= 0) {
      visible = false;
    }

    return visible;
  }, [insertMode.length, isPreview]);

  useEffect(() => {
    if (item.msgType !== 'text') return;

    setCursorIdx(item.data.content ? item.data.content.length : 0);
  }, [item.data.content, item.msgType]);

  return (
    <form.Article label="文本内容">
      <Input.TextArea
        value={item.data.content}
        placeholder="请输入文本内容"
        // @ts-ignore Fusion类型错误
        isPreview={isPreview}
        maxLength={maxTextLength}
        showLimitHint
        renderPreview={(val: string) => <p style={{ whiteSpace: 'pre-wrap' }}>{val}</p>}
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
            () => {
              const textareaDom = document.activeElement as HTMLTextAreaElement;
              setCursorIdx(textareaDom.selectionStart);
            },
            false,
          );
        }}
      />

      <div style={{ display: insertVisible ? 'flex' : 'none', alignItems: 'center', paddingTop: '12px' }}>
        <div style={{ fontSize: '12px', color: '#A2A6AD', marginRight: '12px' }}>点击插入</div>
        <Button.Group size="small">
          {insertMode.map((insertItem) => {
            switch (insertItem) {
              case 'emoji':
                return (
                  <Emoji
                    key={insertItem}
                    onSelect={(native) => handleInsert(native)}
                    trigger={<Button size="small">表情</Button>}
                    align="t"
                  />
                );

              case 'nickname':
                return (
                  <Button key={insertItem} onClick={() => handleInsert('{{.Nickname}}')}>
                    昵称
                  </Button>
                );

              case 'date':
                return (
                  <Button key={insertItem} onClick={() => handleInsert('{{.DateTime}}')}>
                    日期
                  </Button>
                );

              case 'link':
                return (
                  <Button key={insertItem}>
                    <PopInsert onInsert={handleInsert}>链接</PopInsert>
                  </Button>
                );
              case 'miniprogram':
                return (
                  <Button key={insertItem}>
                    <PopInsert insertType="miniProgram" onInsert={handleInsert}>
                      小程序
                    </PopInsert>
                  </Button>
                );

              case 'interactiveLink':
                return (
                  <Button key={insertItem}>
                    <PopInsert insertType="interactiveLink" onInsert={handleInsert}>
                      互动链
                    </PopInsert>
                  </Button>
                );

              default:
                return <></>;
            }
          })}
        </Button.Group>
      </div>
    </form.Article>
  );
};
