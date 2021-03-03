import { Button, form } from '@cool/cool-ui';
import Img from '@icedesign/img';
import React, { PropsWithChildren, useMemo } from 'react';

import { ImageManagerApi } from '../../ImageManager';
import { IOfficeAccountItem } from '../../../models/OfficialAccount';

type IMessageItem = Wechat.Message.IMessageMiniItem;

const { Input } = form;

export default ({
  item,
  itemIdx,
  isEditing,
  officialAccountList,
  putMessage,
}: PropsWithChildren<{
  itemIdx: number;
  isEditing: boolean;
  item: IMessageItem;
  officialAccountList: IOfficeAccountItem[];
  putMessage: <T extends IMessageItem>(itemIdx: number, item: T) => void;
}>) => {
  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview: !isEditing,
    };
  }, [isEditing]);

  function upload() {
    const { close } = ImageManagerApi({
      officialAccountList,
      onItemTap(e, type) {
        putMessage<IMessageItem>(itemIdx, {
          ...item,
          data: {
            ...item.data,
            thumbMediaId: e.id,
            thumbUrl: e.url,
            type,
          },
        });
        close();
      },
    });
  }

  function handleChange(key: keyof IMessageItem['data'], val: string) {
    putMessage<IMessageItem>(itemIdx, {
      ...item,
      data: {
        ...item.data,
        [key]: val,
      },
    });
  }

  return (
    <div>
      <form.Article label="卡片标题">
        <Input
          {...inputBaseProps}
          value={item.data.title}
          defaultValue={item.data.title}
          placeholder="请输入卡片标题"
          onChange={(val) => {
            handleChange('title', val);
          }}
        />
      </form.Article>

      <form.Article label="卡片封面">
        <>
          {item.data.thumbUrl && (
            <Img
              width={550}
              height={200}
              src={item.data.thumbUrl}
              type="contain"
              shape="rounded"
              style={{ background: '#f7f8f9', margin: '10px 0' }}
            />
          )}

          {isEditing && (
            <Button className="mt2n" onClick={upload}>
              点击选择图片
            </Button>
          )}
        </>
      </form.Article>

      <form.Article label="小程序appId">
        <Input
          {...inputBaseProps}
          value={item.data.appid}
          defaultValue={item.data.appid}
          placeholder="请输入小程序appId"
          onChange={(val) => {
            handleChange('appid', val);
          }}
        />
      </form.Article>

      <form.Article label="小程序路径">
        <Input
          {...inputBaseProps}
          value={item.data.pagePath}
          defaultValue={item.data.pagePath}
          placeholder="请输入小程序路径"
          onChange={(val) => {
            handleChange('pagePath', val);
          }}
        />
      </form.Article>
    </div>
  );
};
