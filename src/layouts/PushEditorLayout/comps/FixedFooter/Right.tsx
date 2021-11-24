import React, { PropsWithChildren } from 'react';
import { useHistory } from 'ice';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';
import { Button, Dialog } from '@cool/cool-ui';

import PushPlanModel, { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import useDevice from '@/subtree/shared/src/hooks/useDevice';
import { usePersistFn } from 'cool-hooks';

export default ({
  children,
  isEditing,
  planStatus,
  onSave,
}: PropsWithChildren<{
  isEditing: boolean;
  planStatus: IPushPlanItem['status'];
  onSave: () => void;
}>) => {
  const history = useHistory();
  const [, setQuery] = useSearchQuery(
    {
      type: 'plan',
      mode: 'preview',
    },
    {
      navigateMode: 'replace',
    },
  );

  const editInfo = PushPlanModel.getPlanEditInfo({ status: planStatus });

  function goEdit() {
    setQuery({
      mode: 'edit',
    });
  }

  const handleEdit = usePersistFn(() => {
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
  });

  const handleQuitEdit = usePersistFn(() => {
    if (history.location.pathname === '/plan/create') {
      history.go(-1);
      return;
    }

    setQuery({
      mode: 'preview',
    });
  });

  const { device } = useDevice();

  return (
    <div className="flex " style={{ flexShrink: 0 }}>
      {isEditing ? (
        <>
          {children}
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
        </>
      ) : (
        <Button className="ml2n" onClick={handleEdit} disabled={editInfo.disabled}>
          编 辑
        </Button>
      )}
    </div>
  );
};
