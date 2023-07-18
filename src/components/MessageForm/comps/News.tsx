import Img from '@icedesign/img';
import { usePersistFn } from 'cool-hooks';
import { Button, form } from '@cool/cool-ui';
import React, { useContext, useMemo } from 'react';

import { messageFormStoreDispatcher } from '../store';
import { Wechat } from 'wechat-mp-specs/typings/message';

// Comps
type IMessageItem = Wechat.Message.IMessageNewsItem;
type IMessageItemArticlesItem = IMessageItem['data']['articles'][0];

const { Input } = form;
export default ({
  item,
  itemIdx,
  isPreview,
  onChooseImage,
}: {
  itemIdx: number;
  item: IMessageItem;
  isPreview: boolean;
  onChooseImage: () => void;
}) => {
  if (item.data.articles.length === 0) return null;

  const { onPutItem } = useContext(messageFormStoreDispatcher);
  const data = useMemo(() => item.data.articles[0], [item.data.articles]);

  const handleChange = usePersistFn((key: keyof IMessageItemArticlesItem, val: string) => {
    onPutItem<IMessageItem>(itemIdx, {
      ...item,
      data: {
        ...item.data,
        articles: [
          {
            ...item.data.articles[0],
            [key]: val,
          },
        ],
      },
    });
  });

  return (
    <>
      <form.Article label="卡片封面">
        <>
          {data.picUrl && (
            <div
              style={{
                background: '#f7f8f9',
                margin: '10px 0 0',
                width: '100%',
                height: '200px',
                textAlign: 'center',
              }}
            >
              <Img height={200} src={data.picUrl} type="contain" />
            </div>
          )}

          {!isPreview && (
            <Button className="mt2n" onClick={onChooseImage}>
              点击选择图片
            </Button>
          )}
        </>
      </form.Article>

      <form.Article label="图文标题">
        <Input
          className="mt2n"
          style={{ display: 'block', width: '100%' }}
          value={data.title}
          defaultValue={data.title}
          placeholder="请输入图文标题"
          onChange={(val) => {
            handleChange('title', val);
          }}
          // @ts-ignore Fusion类型错误
          isPreview={isPreview}
        />
      </form.Article>

      <form.Article label="图文描述">
        <Input.TextArea
          value={data.description}
          defaultValue={data.description}
          placeholder="请输入图文描述"
          className="mt2n"
          style={{
            display: 'block',
            width: '100%',
          }}
          onChange={(val) => {
            handleChange('description', val);
          }}
          // @ts-ignore Fusion类型错误
          isPreview={isPreview}
          renderPreview={(val: string) => <p style={{ wordWrap: 'break-word', wordBreak: 'normal' }}>{val}</p>}
        />
      </form.Article>

      <form.Article label="外链地址">
        <Input
          className="mt2n"
          style={{ display: 'block', width: '100%' }}
          value={data.url}
          defaultValue={data.url}
          placeholder="请输入外链地址 请以http://或https://开头"
          onChange={(val) => {
            handleChange('url', val);
          }}
          // @ts-ignore Fusion类型错误
          isPreview={isPreview}
          renderPreview={(val: string) => <p style={{ wordWrap: 'break-word', wordBreak: 'break-all' }}>{val}</p>}
        />
      </form.Article>
    </>
  );
};
