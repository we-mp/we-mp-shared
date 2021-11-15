import { Box, Button, form } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import Emoticon from '../../ Emoticon';

import { messageFormStoreState, messageFormStoreDispatcher, InsertMode } from '../store';

// Comps
import PopInsert from './PopInsert';

type IMessageItem = Wechat.Message.IMessageTextItem & {
  tip?: string;
};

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
      setCursorIdx((preCursorIdx) => {
        return preCursorIdx + insertValue.length;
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

  const initCursorIdx = usePersistFn(() => {
    setCursorIdx(item.data.content ? item.data.content.length : 0);
  });

  useEffect(() => {
    initCursorIdx();
  }, []);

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
        onMouseUp={(e) => {
          const textareaDom = e.target as HTMLTextAreaElement;
          setCursorIdx(textareaDom.selectionStart);
        }}
        onKeyUp={(e) => {
          const textareaDom = e.target as HTMLTextAreaElement;
          setCursorIdx(textareaDom.selectionStart);
        }}
      />
      {item.tip && <div style={{ fontSize: '12px', color: '#7b838a', marginTop: '8px' }}>{item.tip}</div>}

      {insertVisible && (
        <Box direction="row" align="center" wrap padding={[12, 0, 0, 0]}>
          <div style={{ fontSize: '12px', color: '#A2A6AD', marginRight: '12px' }}>点击插入</div>
          <Button.Group size="small">
            {insertMode.map((insertItem) => {
              switch (insertItem) {
                case 'emoji':
                  return (
                    <Emoticon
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

                case 'activeLink':
                  return (
                    <Button key={insertItem}>
                      <PopInsert insertType="activeLink" onInsert={handleInsert}>
                        安卓互动链
                      </PopInsert>
                    </Button>
                  );

                case 'iosActiveLink':
                  return (
                    <Button key={insertItem}>
                      <PopInsert insertType="iosActiveLink" onInsert={handleInsert}>
                        IOS互动链
                      </PopInsert>
                    </Button>
                  );

                default:
                  return <></>;
              }
            })}
          </Button.Group>
        </Box>
      )}
    </form.Article>
  );
};
