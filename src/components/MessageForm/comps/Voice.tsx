import { Button } from '@cool/cool-ui';
import React, { useState } from 'react';
import { Wechat } from 'wechat-mp-specs/typings/message';
import MaterialChooseBtn from './Material/MaterialChooseBtn';
import { useMemoizedFn } from 'ahooks';
import { chooseMedia } from '@uni/video';
import uploadMedias from '../../../libs/uploadMedias';
import MaterialSelectPop from '../../Material/SelectPop';

type IMessageItem = Wechat.Message.IMessageVoiceItem;

function Voice({
  item,
  isPreview,
  chooseFromMaterial,
  onChooseVoice,
}: {
  item: IMessageItem;
  isPreview: boolean;
  chooseFromMaterial?: boolean;
  onChooseVoice: (link: string) => void;
}) {
  const [isCreateMode, setIsCreateMode] = useState(!!item.data.voiceUrl);

  const handleVoice = useMemoizedFn(() => {
    chooseMedia({
      count: 1,
      sourceType: ['album', 'camera'],
      accept: '.mp3,.wma,.wav,.amr',
      success: async (res) => {
        const chooseRes = res as unknown as { files: File[] };
        if (!chooseRes.files || chooseRes.files.length <= 0) return;

        const links = await uploadMedias({
          links: res.files.map((item) => window.URL.createObjectURL(item)),
          type: 'video',
        });

        onChooseVoice(links[0]);
      },
    });
  });

  const handleChooseFromMaterial = useMemoizedFn(() => {
    MaterialSelectPop.show({
      defaultType: 'audio',
      onSubmit: (payload, records) => {
        if (!records || records?.length <= 0) return;

        onChooseVoice(records[0].audio?.link || '');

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
      {item.data.voiceUrl && (
        <div style={{ margin: '10px 0' }}>
          <audio src={item.data.voiceUrl} controls />
        </div>
      )}

      <Button onClick={handleVoice}>点击上传语音</Button>
    </>
  );
}

export default Voice;
