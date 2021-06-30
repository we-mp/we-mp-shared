import React, { useEffect } from 'react';
import { useHistory } from 'ice';
import { usePersistFn, useSearchQuery } from 'cool-hooks';
import { Button, SplitButton, Divider } from '@cool/cool-ui';

import usePreview from './usePreview';
import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';

const { Item } = SplitButton;

export default ({
  isEditing,
  editable,
  onSave,
  officialAccountId,
  postState,
  onPreview,
}: {
  isEditing: boolean;
  editable: boolean;
  officialAccountId: number;
  postState: IAddPushPlanBody;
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
            label="手机预览"
            size="large"
            onItemClick={() => handleSplitButtonTap('rePreview')}
            leftButtonProps={{
              onClick: () => handleSplitButtonTap('preview'),
            }}
            className="ml1n"
            autoWidth={false}
            popupAlign="tr tr"
            popupTriggerType="hover"
            popupProps={{ offset: [0, 40] }}
          >
            <Item key="rePreview">换台手机预览</Item>
          </SplitButton>
          <Divider direction="ver" style={{ height: '44px' }} />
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
          <Button className="ml2n" size="large" onClick={handleEdit} disabled={!editable}>
            编 辑
          </Button>
        </>
      )}
      {LinkMiniPopPlaceholder}
    </div>
  );
};
