import Img from '@icedesign/img';
import { Select } from '@alifd/next';
import { Button, form } from '@cool/cool-ui';
import React, { PropsWithChildren, useContext, useMemo } from 'react';

import { messageFormStoreState, messageFormStoreDispatcher } from '../store';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { useDebounceFn, usePersistFn } from 'cool-hooks';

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

  const handleChange = usePersistFn((key: keyof IMessageItem['data'], val: string) => {
    onPutItem<IMessageItem>(itemIdx, {
      ...item,
      data: {
        ...item.data,
        [key]: val,
      },
    });
  });

  const { run: handleInputMiniAppid } = useDebounceFn(
    (appid: string) => {
      onPutItem<IMessageItem>(itemIdx, {
        ...item,
        data: {
          ...item.data,
          appid,
          logo: '',
          name: '',
        },
      });
    },
    {
      wait: 500,
    },
  );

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
        <Select
          {...inputBaseProps}
          dataSource={miniProgramList.map((miniItem) => ({
            label: `${miniItem.nickname} (${miniItem.appid})`,
            value: miniItem.appid,
            appid: miniItem.appid,
            name: miniItem.nickname,
            logo: miniItem.headImgUrl,
          }))}
          fillProps="value"
          showSearch
          followTrigger
          value={item.data.appid}
          placeholder="请选择小程序appId，需先关联小程序"
          menuProps={{
            footer: (
              <div className="pl3n mt1n" style={{ borderTop: '1px solid #e9e7eb', opacity: 0.5 }}>
                仅展示已关联的小程序
              </div>
            ),
          }}
          onSearch={handleInputMiniAppid}
          onChange={(miniAppid, actionType, miniItem) => {
            onPutItem<IMessageItem>(itemIdx, {
              ...item,
              data: {
                ...item.data,
                appid: miniItem.appid,
                logo: miniItem.logo,
                name: miniItem.name,
              },
            });
          }}
        />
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
