import React, { useEffect } from 'react';
import { useHistory } from 'ice';
import { usePersistFn, useSearchQuery } from 'cool-hooks';
import { Button, SplitButton, Divider, Dialog } from '@cool/cool-ui';

import usePreview from './usePreview';
import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';
import PushPlanModel, { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';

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
  const [query, setQuery] = useSearchQuery({
    type: 'plan',
    mode: 'preview',
  });
  const {
    placeholder: PreviewPlaceholder,
    LinkMiniPopPlaceholder,
    show: showPreviewGuide,
    hasScan,
    initScanStatus,
  } = usePreview();

  const editInfo = PushPlanModel.getPlanEditInfo({ status: planStatus });

  const goEdit = usePersistFn(() => {
    setQuery(
      {
        mode: 'edit',
      },
      {
        navigateMode: 'replace',
      },
    );
  });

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

  const handleQuitEdit = usePersistFn(() => {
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
  });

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

  return (
    <div className="flex " style={{ flexShrink: 0 }}>
      {isEditing ? (
        <>
          <SplitButton
            label="预览"
            size="large"
            onItemClick={() => handleSplitButtonTap('rePreview')}
            leftButtonProps={{
              onClick: () => handleSplitButtonTap('preview'),
            }}
            className="mr1n"
            autoWidth={false}
            popupAlign="tr tr"
            popupTriggerType="hover"
            popupProps={{ offset: [0, 40] }}
          >
            <Item key="rePreview">换台手机预览</Item>
          </SplitButton>
          <Divider direction="ver" style={{ height: '40px' }} />
          <Button size="large" type="secondary" onClick={handleQuitEdit} className="ml1n">
            取 消
          </Button>
          <Button type="primary" size="large" className="ml1n" onClick={onSave}>
            确认并创建
          </Button>

          {PreviewPlaceholder}
        </>
      ) : (
        <>
          <Button className="ml2n" size="large" onClick={handleEdit} disabled={editInfo.disabled}>
            编 辑
          </Button>
        </>
      )}
      {LinkMiniPopPlaceholder}
    </div>
  );
};
