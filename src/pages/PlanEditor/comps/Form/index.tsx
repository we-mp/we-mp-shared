import { form } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import services from '@/services';
import editorStore from '../../editorStore';
import { ImageManagerApi, IImageManagerProps } from '@/subtree/shared/src/components/ImageManager';
import { IOfficialAccountCommonMiniProgramItem } from '@/subtree/shared/src/models/OfficialAccount';

// Libs
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

// Comps
import Filters from '@/layouts/EditorLayout/comps/Filters';
import PushTime from '@/layouts/EditorLayout/comps/PushTime';
import MessageForm from '@/subtree/shared/src/components/MessageForm';

const { Input } = form;

const MESSAGE_FORM_TYPE_OPTIONS: Array<{
  label: string;
  value: Wechat.Message.IMessageItem['msgType'];
}> = [
  {
    label: '文本',
    value: 'text',
  },
  {
    label: '小程序',
    value: 'miniProgramPage',
  },
  {
    label: '图片',
    value: 'image',
  },
  {
    label: '外链图文',
    value: 'news',
  },
];

export default () => {
  const storeState = editorStore.useState();
  const storeDispatcher = editorStore.useDispatcher();
  const [miniProgramList, setMiniProgramList] = useState<IOfficialAccountCommonMiniProgramItem[]>([]);

  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview: !storeState.isEditing,
    };
  }, [storeState.isEditing]);

  const handleChooseImage = useCallback((callback: IImageManagerProps['onItemTap']) => {
    const { close } = ImageManagerApi({
      officialAccountList: [],
      onItemTap(e, type) {
        callback?.(e, type);
        close();
      },
    });
  }, []);

  const initMiniProgramData = usePersistFn(async () => {
    try {
      const { data: res } = await services.officialAccount.getCommonMiniProgram(
        storeState.targetOfficialAccountState.map((item) => item.id),
      );
      setMiniProgramList(res);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useEffect(() => {
    if (storeState.targetOfficialAccountState.length <= 0) return;
    initMiniProgramData();
  }, [initMiniProgramData, storeState.targetOfficialAccountState]);

  return (
    <>
      <form.Section title="基础信息">
        <form.Article label={`${storeState.type === 'plan' ? '计划' : '方案'}名称`}>
          <Input
            {...inputBaseProps}
            size="large"
            value={storeState.postState.name}
            defaultValue={storeState.postState.name}
            placeholder={`填写方案${storeState.type === 'plan' ? '计划' : '方案'}名称`}
            onChange={(val) => {
              storeDispatcher.setState((draft) => {
                draft.postState.name = val;
              });
            }}
          />
        </form.Article>
      </form.Section>

      <form.Section title="推送内容" desc={storeState.isEditing ? '管理推送给用户的内容，支持多条及多种内容类型' : ''}>
        <MessageForm
          isPreview={!storeState.isEditing}
          typeOptions={MESSAGE_FORM_TYPE_OPTIONS}
          miniProgramList={miniProgramList}
          messageList={storeState.postState.messageList}
          onChooseImage={handleChooseImage}
          onAddItem={storeDispatcher.addMessage}
          onPutItem={storeDispatcher.putMessage}
          onDeleteItem={storeDispatcher.deleteMessage}
          onTypeChange={storeDispatcher.handleMessageTypeChange}
          onMoveUpItem={(itemIdx) => storeDispatcher.moveMessage(itemIdx, itemIdx - 1)}
          onMoveDownItem={(itemIdx) => storeDispatcher.moveMessage(itemIdx, itemIdx + 1)}
        />
      </form.Section>

      <form.Section title="推送设置" desc={storeState.isEditing ? '设置推送的目标人群和时间' : ''}>
        <form.Article label="推送人群">
          <Filters
            isEditing={storeState.isEditing}
            targetType={storeState.postState.targetType}
            targetFilters={storeState.postState.targetFilters}
            handleAddFilter={storeDispatcher.handleAddFilter}
            onTypeChange={storeDispatcher.handleFilterTypeChange}
            handleDeleteFilter={storeDispatcher.handleDeleteFilter}
            handleFilterChange={storeDispatcher.handleFilterChange}
          />
        </form.Article>
        <form.Article label="推送时间">
          <PushTime
            isEditing={storeState.isEditing}
            pushSchedule={storeState.postState.pushSchedule}
            onChange={storeDispatcher.handlePushTimeChange}
          />
        </form.Article>
      </form.Section>
    </>
  );
};
