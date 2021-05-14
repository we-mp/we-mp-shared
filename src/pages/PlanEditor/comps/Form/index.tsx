import { form } from '@cool/cool-ui';
import React, { useCallback, useMemo } from 'react';

import editorStore from '../../editorStore';

// Libs

// Comps
import PushTime from '@/layouts/EditorLayout/comps/PushTime';
import MessageForm from '@/subtree/shared/src/components/MessageForm';
import { Radio } from '@alifd/next';
import './index.scss';
import { IMpNewsManagerApi, IMpNewsManagerProps } from '@/subtree/shared/src/components/MpNewsManager';
import OfficialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import { IOfficialAccountExtraItem } from '@/subtree/shared/src/models/OfficialAccount';
import { EInsertModeType } from '@/subtree/shared/src/components/MessageForm/store';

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
    label: '图文',
    value: 'mpNews',
  },
];

export default () => {
  const storeState = editorStore.useState();
  const storeDispatcher = editorStore.useDispatcher();
  const officialAccountState = OfficialAccountStore.useState();

  const inputBaseProps = useMemo(() => {
    return {
      className: 'mt2n',
      style: { display: 'block', width: '100%' },
      isPreview: !storeState.isEditing,
    };
  }, [storeState.isEditing]);

  const handleChooseMpNews = useCallback(
    (callback: IMpNewsManagerProps['onItemTap']) => {
      let officialAccountList: IOfficialAccountExtraItem[] = JSON.parse(JSON.stringify(officialAccountState.list));
      const targetOfficialAccountIds = storeState.targetOfficialAccountState.map((item) => item.id);
      if (storeState.targetOfficialAccountState.length > 0) {
        officialAccountList = officialAccountList.filter((item) => targetOfficialAccountIds.indexOf(item.id) >= 0);
      }
      const { close } = IMpNewsManagerApi({
        officialAccountList,
        onItemTap(e) {
          callback?.(e);
          close();
        },
      });
    },
    [officialAccountState.list, storeState.targetOfficialAccountState],
  );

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
          limitCount={1}
          insertMode={[
            EInsertModeType.EMOJI,
            EInsertModeType.DATE,
            EInsertModeType.LINK,
            EInsertModeType.MINIPROGRAM,
            EInsertModeType.INTERACTIVE_LINK,
          ]}
          typeOptions={MESSAGE_FORM_TYPE_OPTIONS}
          miniProgramList={[]}
          messageList={[storeState.postState.message]}
          onChooseImage={() => {}}
          onChooseMpNews={handleChooseMpNews}
          onAddItem={() => {}}
          onPutItem={storeDispatcher.putMessage}
          onDeleteItem={() => {}}
          onTypeChange={storeDispatcher.handleMessageTypeChange}
          onMoveUpItem={() => {}}
          onMoveDownItem={() => {}}
        />
      </form.Section>

      <form.Section title="推送设置" desc={storeState.isEditing ? '设置推送的目标人群和时间' : ''}>
        <form.Article label="是否出现在微信历史记录">
          <div className="mt2n">
            <Radio.Group
              isPreview={!storeState.isEditing}
              value={storeState.postState.isToAll ? 'Yes' : 'No'}
              onChange={(val) => {
                storeDispatcher.setPostState({
                  ...storeState.postState,
                  isToAll: val === 'Yes',
                });
              }}
            >
              <Radio value="Yes">是</Radio>
              <Radio value="No">否</Radio>
            </Radio.Group>
          </div>
        </form.Article>
        <form.Article label="推送时间">
          <PushTime
            isEditing={storeState.isEditing}
            pushType={storeState.postState.pushType}
            pushTime={storeState.postState.pushTime}
            onChange={storeDispatcher.handlePushTimeChange}
          />
        </form.Article>
      </form.Section>
    </>
  );
};
