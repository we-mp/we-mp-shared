import { Box, Button, form } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import { useMemoizedFn } from 'ahooks';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import Emoticon from '../../ Emoticon';
import { messageFormStoreState, messageFormStoreDispatcher, InsertMode } from '../store';
import getStringLengthByUTF8 from '../../../libs/getStringLengthByUTF8';
// Comps
import PopInsert from './PopInsert';
import MaterialSelectPop from '../../Material/SelectPop';
interface IMessageItem extends Wechat.Message.IMessageTextItem {
  tip?: string;
  data: {
    content: string;
  };
}

const { Input } = form;
export default ({
  item,
  itemIdx,
  insertMode,
  maxTextLength,
  chooseFromMaterial,
}: {
  itemIdx: number;
  item: IMessageItem;
  insertMode: InsertMode;
  maxTextLength?: number;
  chooseFromMaterial?: boolean;
}) => {
  const { isPreview } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const [cursorIdx, setCursorIdx] = useState(0);
  const [focus, setFocus] = useState(false);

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

  const showPlaceholder = useMemo(() => {
    if (isPreview || focus) return false;
    return !item.data.content;
  }, [isPreview, focus, chooseFromMaterial, item.data.content]);

  const initCursorIdx = usePersistFn(() => {
    setCursorIdx(item.data.content ? item.data.content.length : 0);
  });

  const handleChooseFromMaterial = useMemoizedFn(() => {
    MaterialSelectPop.show({
      defaultType: 'text',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        const newContent = records[0].text?.content || '';
        onPutItem(itemIdx, {
          ...item,
          data: {
            content: newContent,
          },
        });

        setCursorIdx(newContent ? newContent.length : 0);
      },
    });
  });

  useEffect(() => {
    initCursorIdx();
  }, []);

  const [utf8Length, setUtf8Length] = useState(0);
  useEffect(() => {
    setUtf8Length(getStringLengthByUTF8(item.data.content));
  }, [item]);

  return (
    <form.Article label="文本内容">
      <div className="relative">
        <Input.TextArea
          // @ts-ignore Fusion类型错误
          composition
          cutString={false}
          value={item.data.content}
          placeholder={chooseFromMaterial ? undefined : '请输入文本内容'}
          isPreview={isPreview}
          maxLength={maxTextLength}
          showLimitHint
          renderPreview={(val: string) => (
            <p style={{ wordWrap: 'break-word', wordBreak: 'normal', whiteSpace: 'pre-wrap' }}>{val}</p>
          )}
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
          onFocus={() => {
            setFocus(true);
          }}
          onBlur={() => {
            setFocus(false);
          }}
        />

        {showPlaceholder && chooseFromMaterial && (
          <div className="absolute left-0 top-0 right-0 bottom-0 py-2.5 px-3 pointer-events-none">
            <div className="h-full text-sm text-gray-400 bg-white">
              <div className="pointer-events-none flex items-baseline">
                请输入文本内容，或
                <span
                  className=" border-b hover:text-blue-600 hover:border-blue-500 border-gray-300 border-dotted cursor-pointer pointer-events-auto mx-0.5"
                  onClick={handleChooseFromMaterial}
                >
                  从素材库选择
                </span>
              </div>
            </div>
          </div>
        )}

        {maxTextLength != undefined && !isPreview && (
          <div
            className={`w-1/2 rounded text-end absolute bottom-[1px] right-[1px] pb-1 pr-2 bg-white`}
            style={{
              color: utf8Length > maxTextLength ? '#ff3000' : '#9ca0a9',
            }}
          >
            {utf8Length}/{maxTextLength}
          </div>
        )}
      </div>

      {item.tip && <div style={{ fontSize: '12px', color: '#7b838a', marginTop: '8px' }}>{item.tip}</div>}

      {insertVisible && (
        <Box direction="row" align="center" padding={[12, 0, 0, 0]}>
          <div style={{ fontSize: '12px', color: '#A2A6AD', marginRight: '12px', whiteSpace: 'nowrap' }}>点击插入</div>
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
                    <PopInsert key={insertItem} onInsert={handleInsert}>
                      <Button size="small">链接</Button>
                    </PopInsert>
                  );
                case 'miniprogram':
                  return (
                    <PopInsert key={insertItem} insertType="miniProgram" onInsert={handleInsert}>
                      <Button size="small">小程序</Button>
                    </PopInsert>
                  );

                case 'interactiveLink':
                  return (
                    <PopInsert key={insertItem} insertType="interactiveLink" onInsert={handleInsert}>
                      <Button size="small">互动链</Button>
                    </PopInsert>
                  );

                case 'activeLink':
                  return (
                    <PopInsert key={insertItem} insertType="activeLink" onInsert={handleInsert}>
                      <Button size="small">安卓互动链</Button>
                    </PopInsert>
                  );

                case 'iosActiveLink':
                  return (
                    <PopInsert key={insertItem} insertType="iosActiveLink" onInsert={handleInsert}>
                      <Button size="small">IOS互动链</Button>
                    </PopInsert>
                  );

                case 'customVariable':
                  return (
                    <PopInsert key={insertItem} insertType="customVariable" onInsert={handleInsert}>
                      <Button size="small">自定义变量</Button>
                    </PopInsert>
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
