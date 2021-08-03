import React, { PropsWithChildren } from 'react';

// Comps
import Right from './Right';

import styles from './index.module.scss';
import { IAddPushPlanBody, IPushPlanItem } from '@/subtree/shared/src/models/PushPlan';

export default ({
  isEditing,
  children,
  previewOfficialAccountId,
  postState,
  planStatus,
  onSave,
  onPreview,
}: PropsWithChildren<{
  isEditing: boolean;
  previewOfficialAccountId: number;
  postState: IAddPushPlanBody;
  planStatus: IPushPlanItem['status'];
  onSave: () => void;
  onPreview: (callback: () => void) => void;
}>) => {
  return (
    <div className={styles.fixedFooter}>
      <div className={styles.Left}>{children}</div>

      <Right
        isEditing={isEditing}
        officialAccountId={previewOfficialAccountId}
        postState={postState}
        planStatus={planStatus}
        onSave={onSave}
        onPreview={onPreview}
      />
    </div>
  );
};
