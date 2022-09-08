import services from '@/services';
import { Upload } from '@alifd/next';
import { Button, Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import catchAndShowError from '../../../libs/catchAndShowError';

type IMessageItem = Wechat.Message.IMessageVoiceItem;

function Voice({
  item,
  isPreview,
  onChooseVoice,
}: {
  item: IMessageItem;
  isPreview: boolean;
  onChooseVoice: (link: string) => void;
}) {
  const beforeUpload = usePersistFn((file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.total > 2 * 1024 * 1024) {
          Message.warning({
            title: '语音最大不能超过2MB',
            className: 'message-filled',
            duration: 1200,
          });
          reject();
          return;
        }

        const voice = new Audio();
        voice.oncanplay = () => {
          if (voice.duration > 60) {
            Message.warning({
              title: '语音最长不能超过60s',
              className: 'message-filled',
              duration: 1200,
            });
            reject();
            return;
          }

          resolve(file);
        };
        voice.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  });

  const customRequest = usePersistFn(async ({ file }: { file: File }) => {
    try {
      const res = await services.media.uploadFile(file);
      onChooseVoice(res.data.link);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return (
    <>
      {item.data.voiceUrl && (
        <div style={{ margin: '10px 0' }}>
          <audio src={item.data.voiceUrl} controls />
        </div>
      )}

      <Upload
        action=""
        multiple={false}
        beforeUpload={beforeUpload}
        accept=".mp3,.wma,.wav,.amr"
        request={customRequest}
        style={{
          display: isPreview ? 'none' : 'block',
        }}
      >
        <Button>点击上传语音</Button>
      </Upload>
    </>
  );
}

export default Voice;
