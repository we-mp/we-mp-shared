import React from 'react';
import { useHistory } from 'ice';
import { useComponentApi, usePersistFn, useSearchQuery } from 'cool-hooks';
import { Button, Message, SplitButton } from '@cool/cool-ui';

import { IAddPushPlanBody, IMassPushPreviewInfo } from '@/models/Plan';
import planCheck from '@/libs/planCheck';
import PreviewSend from '../PreviewSend';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

const { Item } = SplitButton;

export default ({
  isEditing,
  editable,
  onSave,
  officialAccountId,
  postState,
}: {
  isEditing: boolean;
  editable: boolean;
  officialAccountId: number;
  postState: IAddPushPlanBody;
  onSave: () => void;
}) => {
  const history = useHistory();
  const [query, setQuery] = useSearchQuery({
    type: 'plan',
    mode: 'preview',
  });
  const [CreatePreviewSendApi, PreviewSendPlaceholder] = useComponentApi(PreviewSend, {});

  function handleEdit() {
    setQuery(
      {
        mode: 'edit',
      },
      {
        navigateMode: 'replace',
      },
    );
  }

  function handleQuitEdit() {
    if (history.location.pathname === '/plan/create') {
      history.go(-1);
      return;
    }

    setQuery(
      {
        mode: 'preview',
      },
      {
        navigateMode: 'replace',
      },
    );
  }

  async function submitPreview(payload: IMassPushPreviewInfo) {
    Message.loading({
      title: '推送中',
      duration: 0,
      className: 'message-filled',
    });
    try {
      await services.plan.previewMessage(payload);
      Message.success({
        duration: 1200,
        title: '已推送预览',
        className: 'message-filled',
      });
    } catch (err) {
      catchAndShowError(err);
    }
  }

  const handleSplitButtonTap = usePersistFn((key: string) => {
    switch (key) {
      case 'preview':
        planCheck(postState, () => {
          CreatePreviewSendApi.show({
            onCancel: () => {
              CreatePreviewSendApi.hide();
            },
            onSubmit: (name: string) => {
              submitPreview({
                oid: officialAccountId,
                message: postState.message,
                isName: true,
                toUser: name,
              });
              CreatePreviewSendApi.hide();
            },
          });
        });
        break;

      default:
        break;
    }
  });

  return (
    <div className="flex " style={{ flexShrink: 0 }}>
      {isEditing ? (
        <>
          <Button size="large" type="secondary" onClick={handleQuitEdit}>
            取 消
          </Button>
          <SplitButton
            type="primary"
            label="确认并创建"
            size="large"
            onItemClick={handleSplitButtonTap}
            leftButtonProps={{
              onClick: onSave,
            }}
            className="ml1n"
            autoWidth={false}
            popupAlign="tr tr"
            popupTriggerType="hover"
            popupProps={{ offset: [0, 40] }}
          >
            <Item key="preview">手机预览</Item>
          </SplitButton>
          {PreviewSendPlaceholder}
        </>
      ) : (
        <>
          <Button className="ml2n" size="large" onClick={handleEdit} disabled={!editable}>
            编 辑
          </Button>
        </>
      )}
    </div>
  );
};
