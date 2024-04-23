import Img from '@icedesign/img';
import { Button, form } from '@cool/cool-ui';
import React, { PropsWithChildren, useContext, useMemo, useState } from 'react';

import { messageFormStoreState, messageFormStoreDispatcher } from '../store';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { useDebounceFn, usePersistFn } from 'cool-hooks';
import { useMemoizedFn } from 'ahooks';
import { chooseImage } from '@uni/image';
import uploadImages from '../../../libs/uploadImages';
import MaterialChooseBtn from './Material/MaterialChooseBtn';
import MaterialSelectPop from '../../Material/SelectPop';

type IMessageItem = Wechat.Message.IMessageMiniItem;

const { Input, Select } = form;

export default ({
  item,
  itemIdx,
  chooseFromMaterial,
}: PropsWithChildren<{
  isPreview: boolean;
  itemIdx: number;
  item: IMessageItem;
  chooseFromMaterial?: boolean;
}>) => {
  const { isPreview, miniProgramList } = useContext(messageFormStoreState);
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const [isCreateMode, setIsCreateMode] = useState(!!item.data.appid);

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

  const handleImage = useMemoizedFn(() => {
    chooseImage({
      count: 1,
      sourceType: ['album', 'camera'],
      success: async (res) => {
        const chooseRes = res as unknown as { files: File[] };
        if (!chooseRes.files || chooseRes.files.length <= 0) return;

        const links = await uploadImages({ links: res.tempFilePaths });

        onPutItem<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            thumbUrl: links[0],
          },
        });
      },
    });
  });

  const handleChange = usePersistFn((key: keyof IMessageItem['data'], val: string) => {
    onPutItem<IMessageItem>(itemIdx, {
      ...item,
      data: {
        ...item.data,
        [key]: val,
      },
    });
  });

  const handleChooseFromMaterial = useMemoizedFn(() => {
    MaterialSelectPop.show({
      defaultType: 'miniProgram',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        const newValue = records[0].miniProgram;
        onPutItem(itemIdx, {
          ...item,
          data: {
            ...item.data,
            title: newValue?.title || '',
            appid: newValue?.appid || '',
            pagePath: newValue?.pagePath || '',
            name: newValue?.username || '',
            logo: newValue?.appIcon || '',
            thumbUrl: newValue?.imgUrl || '',
            thumbMediaId: 0,
            type: 'localhost',
          },
        });

        setIsCreateMode(true);
      },
    });
  });

  const { run: handleInputMiniAppid } = useDebounceFn(
    (appid: string) => {
      onPutItem<IMessageItem>(itemIdx, {
        ...item,
        data: {
          ...item.data,
          appid: appid.replace(/\s/g, ''),
          logo: '',
          name: '',
        },
      });
    },
    {
      wait: 500,
    },
  );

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
            <Button className="mt2n" onClick={handleImage}>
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
          placeholder="请选择小程序appId"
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
