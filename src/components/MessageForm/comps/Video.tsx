import { Input } from '@alifd/next';
import { Button, form } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import { useMemoizedFn } from 'ahooks';
import React, { useContext, useMemo, useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import { messageFormStoreDispatcher } from '../store';
import MaterialChooseBtn from './Material/MaterialChooseBtn';
import { chooseMedia } from '@uni/video';
import uploadMedias from '../../../libs/uploadMedias';
import MaterialSelectPop from '../../Material/SelectPop';

type IMessageItem = Wechat.Message.IMessageVideoItem;

function Video({
  item,
  itemIdx,
  isPreview,
  chooseFromMaterial,
}: {
  item: IMessageItem;
  itemIdx: number;
  isPreview: boolean;
  chooseFromMaterial?: boolean;
}) {
  const [isCreateMode, setIsCreateMode] = useState(!!item.data.videoUrl);

  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const handleVideo = useMemoizedFn(() => {
    chooseMedia({
      count: 1,
      sourceType: ['album', 'camera'],
      accept: 'video/*',
      success: async (res) => {
        const chooseRes = res as unknown as { files: File[] };
        if (!chooseRes.files || chooseRes.files.length <= 0) return;

        const links = await uploadMedias({
          links: res.files.map((item) => window.URL.createObjectURL(item)),
          type: 'video',
        });

        onPutItem<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            mediaId: 0,
            type: 'localhost',
            videoUrl: links[0],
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
      defaultType: 'video',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        onPutItem<IMessageItem>(itemIdx, {
          msgType: item.msgType,
          data: {
            ...item.data,
            mediaId: 0,
            type: 'localhost',
            videoUrl: records[0].video?.link || '',
          },
        });

        setIsCreateMode(true);
      },
    });
  });

  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview,
    };
  }, [isPreview]);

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
      <form.Article label="视频标题">
        <Input
          {...inputBaseProps}
          value={item.data.title}
          defaultValue={item.data.title}
          placeholder="请输入视频标题"
          onChange={(val) => {
            handleChange('title', val);
          }}
        />
      </form.Article>

      <form.Article label="视频描述">
        <Input
          {...inputBaseProps}
          value={item.data.description}
          defaultValue={item.data.description}
          placeholder="请输入视频描述"
          onChange={(val) => {
            handleChange('description', val);
          }}
        />
      </form.Article>

      {/* <form.Article label="视频缩略图">
        <>
          {item.data.thumbMediaUrl && (
            <div
              style={{
                background: '#f7f8f9',
                margin: '10px 0',
                width: '100%',
                height: '200px',
                textAlign: 'center',
              }}
            >
              <Img height={200} src={item.data.thumbMediaUrl} type="contain" />
            </div>
          )}

          {!isPreview && (
            <Button className="mt2n" onClick={onChooseImage}>
              点击选择图片
            </Button>
          )}
        </>
      </form.Article> */}

      <form.Article label="视频">
        {item.data.videoUrl && (
          <div
            style={{
              margin: '10px 0',
              width: '100%',
              height: '200px',

              overflow: 'hidden',
            }}
          >
            <video style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={item.data.videoUrl} controls />
          </div>
        )}

        <Button onClick={handleVideo}>点击上传视频</Button>
      </form.Article>
    </div>
  );
}

export default Video;
