import React, { useEffect } from 'react';
import { useHistory } from 'ice';
import { usePersistFn, useSearchQuery } from 'cool-hooks';
import { Button, SplitButton } from '@cool/cool-ui';

import usePreview from './usePreview';
import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';

const { Item, Divider } = SplitButton;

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

            <Divider
              style={{
                display: hasScan ? 'block' : 'none',
              }}
            />
            {hasScan && <Item key="rePreview">换台手机预览</Item>}
          </SplitButton>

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
