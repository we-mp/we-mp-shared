import services from '@/services';
import { Input, Upload } from '@alifd/next';
import { Button, form, Message } from '@cool/cool-ui';
import Img from '@icedesign/img';
import { usePersistFn } from 'cool-hooks';
import React, { useContext, useMemo } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import catchAndShowError from '../../../libs/catchAndShowError';
import { messageFormStoreDispatcher } from '../store';

type IMessageItem = Wechat.Message.IMessageVideoItem;

function Video({
  item,
  itemIdx,
  isPreview,
  onChooseVideo,
  onChooseImage,
}: {
  item: IMessageItem;
  itemIdx: number;
  isPreview: boolean;
  onChooseVideo: (link: string) => void;
  onChooseImage: () => void;
}) {
  const { onPutItem } = useContext(messageFormStoreDispatcher);

  const beforeUpload = usePersistFn((file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.total > 10 * 1024 * 1024) {
          Message.warning({
            title: '视频最大不能超过10MB',
            className: 'message-filled',
            duration: 1200,
          });

          reject();
          return;
        }
        resolve(file);
      };
      reader.readAsDataURL(file);
    });
  });

  const customRequest = usePersistFn(async ({ file }: { file: File }) => {
    try {
      const res = await services.media.uploadFile(file);
      onChooseVideo(res.data.link);
    } catch (err) {
      catchAndShowError(err);
    }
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

  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview,
    };
  }, [isPreview]);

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

        <Upload
          action=""
          multiple={false}
          beforeUpload={beforeUpload}
          accept="video/mp4"
          request={customRequest}
          style={{
            display: isPreview ? 'none' : 'block',
          }}
        >
          <Button>点击上传视频</Button>
        </Upload>
      </form.Article>
    </div>
  );
}

export default Video;
