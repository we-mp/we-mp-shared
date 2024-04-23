import Img from '@icedesign/img';
import { usePersistFn } from 'cool-hooks';
import { Button, form } from '@cool/cool-ui';
import React, { useContext, useMemo, useState } from 'react';

import { messageFormStoreDispatcher } from '../store';
import { Wechat } from 'wechat-mp-specs/typings/message';
import MaterialChooseBtn from './Material/MaterialChooseBtn';
import { useMemoizedFn } from 'ahooks';
import { chooseImage } from '@uni/image';
import uploadImages from '../../../libs/uploadImages';
import MaterialSelectPop from '../../Material/SelectPop';

// Comps
type IMessageItem = Wechat.Message.IMessageNewsItem;
type IMessageItemArticlesItem = IMessageItem['data']['articles'][0];

const { Input } = form;
export default ({
  item,
  itemIdx,
  isPreview,
  chooseFromMaterial,
}: {
  itemIdx: number;
  item: IMessageItem;
  isPreview: boolean;
  chooseFromMaterial?: boolean;
}) => {
  if (item.data.articles.length === 0) return null;

  const [isCreateMode, setIsCreateMode] = useState(!!item.data.articles[0].picUrl);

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

  const handleImage = useMemoizedFn(() => {
    chooseImage({
      count: 1,
      sourceType: ['album', 'camera'],
      success: async (res) => {
        const chooseRes = res as unknown as { files: File[] };
        if (!chooseRes.files || chooseRes.files.length <= 0) return;

        const links = await uploadImages({ links: res.tempFilePaths });

        handleChange('picUrl', links[0]);
      },
    });
  });

  const handleChooseFromMaterial = useMemoizedFn(() => {
    MaterialSelectPop.show({
      defaultType: 'link',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        const artile = records[0].link;
        onPutItem<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            articles: [
              {
                title: artile?.title || '',
                description: artile?.desc || '',
                url: artile?.link || '',
                picUrl: artile?.imgUrl || '',
              },
            ],
          },
        });

        setIsCreateMode(true);
      },
    });
  });

  if (chooseFromMaterial && !isCreateMode) {
    return (
      <div className="text-xs">
        <div className="flex items-center justify-center py-8">
          <div
            className="rounded-md w-16 h-16 bg-blue-100 bg-opacity-20 flex flex-col justify-center items-center cursor-pointer hover:shadow-lg text-blue-600 font-500"
            onClick={() => {
              setIsCreateMode(true);
            }}
          >
            <i className="md-add ic-outline text-blue-300 block! text-2xl -mt-1.5 " />
            创建
          </div>
          <div className="relative mx-7 h-16 border-r border-gray-100">
            <span className="absolute top-4 -left-3.5 px-2 py-2 bg-white  text-gray-300">或</span>
          </div>

          <MaterialChooseBtn onClick={handleChooseFromMaterial} />
        </div>
      </div>
    );
  }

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
            <Button className="mt2n" onClick={handleImage}>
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
