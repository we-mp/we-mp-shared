import React, { useEffect } from 'react';
import { useHistory } from 'ice';
import { usePersistFn } from 'cool-hooks';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { Button, SplitButton, Divider, Dialog } from '@cool/cool-ui';

import usePreview from './usePreview';
import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';
import PushPlanModel, { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import useDevice from '@/subtree/shared/src/hooks/useDevice';

const { Item } = SplitButton;

export default ({
  isEditing,
  officialAccountId,
  postState,
  planStatus,
  onSave,
  onPreview,
}: {
  isEditing: boolean;
  officialAccountId: number;
  postState: IAddPushPlanBody;
  planStatus: IPushPlanItem['status'];
  onSave: () => void;
  onPreview: (callback: () => void) => void;
}) => {
  const history = useHistory();
  const [query, setQuery] = useSearchQuery(
    {
      type: 'plan',
      mode: 'preview',
    },
    {
      navigateMode: 'replace',
    },
  );
  const {
    placeholder: PreviewPlaceholder,
    LinkMiniPopPlaceholder,
    show: showPreviewGuide,
    hasScan,
    initScanStatus,
  } = usePreview();

  const editInfo = PushPlanModel.getPlanEditInfo({ status: planStatus });

  function goEdit() {
    setQuery({
      mode: 'edit',
    });
  }

  function handleEdit() {
    const { title, content } = editInfo;
    if (!title && !content) {
      goEdit();
      return;
    }

    Dialog.confirm({
      title,
      content,
      onOk: () => {
        goEdit();
      },
    });
  }

  function handleQuitEdit() {
    if (history.location.pathname === '/plan/create') {
      history.go(-1);
      return;
    }

    setQuery({
      mode: 'preview',
    });
  }

  const handleSplitButtonTap = usePersistFn((key: string) => {
    switch (key) {
      case 'preview':
        onPreview(() => {
          showPreviewGuide(officialAccountId, postState.messageList, {
            kfInfo: postState.kfInfo,
          });
        });

        break;

      case 'rePreview':
        onPreview(() => {
          showPreviewGuide(officialAccountId, postState.messageList, {
            reload: true,
            kfInfo: postState.kfInfo,
          });
        });

        break;

      default:
        break;
    }
  });

  useEffect(() => {
    if (query.mode !== 'edit') return;
    initScanStatus(officialAccountId);
  }, [initScanStatus, officialAccountId, query.mode]);

  const { device } = useDevice();

  return (
    <div className="flex " style={{ flexShrink: 0 }}>
      {isEditing ? (
        <>
          <SplitButton
            label="预览"
            onItemClick={() => handleSplitButtonTap('rePreview')}
            leftButtonProps={{
              onClick: () => handleSplitButtonTap('preview'),
            }}
            className="mr1n"
            autoWidth={false}
            popupAlign="tr tr"
            popupTriggerType={device === 'phone' ? 'click' : 'hover'}
            popupProps={{ offset: [0, 40] }}
            size={device === 'phone' ? 'small' : 'medium'}
          >
            <Item key="rePreview">换台手机预览</Item>
          </SplitButton>
          <Divider direction="ver" style={{ height: device === 'phone' ? '30px' : '40px' }} />
          <Button
            type="secondary"
            size={device === 'phone' ? 'small' : 'medium'}
            onClick={handleQuitEdit}
            className="ml1n"
          >
            取 消
          </Button>
          <Button type="primary" size={device === 'phone' ? 'small' : 'medium'} className="ml1n" onClick={onSave}>
            确认并创建
          </Button>

          {PreviewPlaceholder}
        </>
      ) : (
        <>
          <Button className="ml2n" onClick={handleEdit} disabled={editInfo.disabled}>
            编 辑
          </Button>
        </>
      )}
      {LinkMiniPopPlaceholder}
    </div>
  );
};
