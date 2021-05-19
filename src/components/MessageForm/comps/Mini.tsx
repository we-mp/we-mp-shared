import Img from '@icedesign/img';
import { Select } from '@alifd/next';
import { Button, form } from '@cool/cool-ui';
import React, { PropsWithChildren, useContext, useMemo } from 'react';

import { messageFormStoreState, messageFormStoreDispatcher } from '../store';
import { Wechat } from 'wechat-mp-specs/typings/message';

type IMessageItem = Wechat.Message.IMessageMiniItem;

const { Input } = form;

export default ({
  item,
  itemIdx,
  onChooseImage,
}: PropsWithChildren<{
  isPreview: boolean;
  itemIdx: number;
  item: IMessageItem;
  onChooseImage: () => void;
}>) => {
  const { isPreview, miniProgramList } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview,
    };
  }, [isPreview]);

  const miniPagePathTipsVisible = useMemo(() => {
    let visible = false;

    if (item.msgType === 'miniProgramPage' && item.data.pagePath) {
      const len = item.data.pagePath.length;
      if (len > 0 && item.data.pagePath.substring(len - 5) === '.html') {
        visible = true;
      }
    }

    return visible;
  }, [item.data.pagePath, item.msgType]);

  function handleChange(key: keyof IMessageItem['data'], val: string) {
    onPutItem<IMessageItem>(itemIdx, {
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
            <div
              style={{
                background: '#f7f8f9',
                margin: '10px 0',
                width: '100%',
                height: '200px',
                textAlign: 'center',
              }}
            >
              <Img height={200} src={item.data.thumbUrl} type="contain" />
            </div>
          )}

          {!isPreview && (
            <Button className="mt2n" onClick={onChooseImage}>
              点击选择图片
            </Button>
          )}
        </>
      </form.Article>

      <form.Article label="小程序appId">
        {/* <Input
          {...inputBaseProps}
          name="miniAppid"
          value={item.data.appid}
          defaultValue={item.data.appid}
          placeholder="请输入小程序appId，需先关联小程序"
          autoComplete="on"
          onChange={(val) => {
            handleChange('appid', val);
          }}
        /> */}
        <Select
          {...inputBaseProps}
          showSearch
          value={item.data.appid}
          placeholder="请选择小程序appId，需先关联小程序"
          onChange={(miniAppid) => {
            const miniItem = miniProgramList.find((miniProgramItem) => miniProgramItem.appid === miniAppid);
            onPutItem<IMessageItem>(itemIdx, {
              ...item,
              data: {
                ...item.data,
                appid: miniItem?.appid ?? '',
                logo: miniItem?.headImgUrl ?? '',
                name: miniItem?.nickname ?? '',
              },
            });
          }}
        >
          {miniProgramList.map((miniProgramItem) => {
            return (
              <Select.Option key={miniProgramItem.appid} value={miniProgramItem.appid}>
                {miniProgramItem.nickname}（{miniProgramItem.appid}）
              </Select.Option>
            );
          })}
        </Select>
      </form.Article>

      <form.Article label="小程序路径">
        <Input
          {...inputBaseProps}
          name="miniPagePath"
          value={item.data.pagePath}
          defaultValue={item.data.pagePath}
          placeholder="请输入小程序路径"
          autoComplete="on"
          onChange={(val) => {
            handleChange('pagePath', val);
          }}
        />
        {miniPagePathTipsVisible && (
          <div className="mt1n" style={{ fontSize: 12, color: '#fa5151' }}>
            格式有误，请删除后缀.html
          </div>
        )}
      </form.Article>
    </div>
  );
};
