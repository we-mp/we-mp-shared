import React, { PropsWithChildren } from 'react';

// Comps
import Right from './Right';

import styles from './index.module.scss';
import { IAddPushPlanBody } from '@/subtree/shared/src/models/PushPlan';

export default ({
  isEditing,
  children,
  editable,
  previewOfficialAccountId,
  postState,
  onSave,
  onPreview,
}: PropsWithChildren<{
  isEditing: boolean;
  editable: boolean;
  previewOfficialAccountId: number;
  postState: IAddPushPlanBody;
  onSave: () => void;
  onPreview: (callback: () => void) => void;
}>) => {
  return (
    <div className={styles.fixedFooter}>
      <div className={styles.Left}>
        <b className={styles.fixedFooterTargetTitle}>推送至：</b>
        {children}
      </div>

      <Right
        isEditing={isEditing}
        editable={editable}
        officialAccountId={previewOfficialAccountId}
        postState={postState}
        onSave={onSave}
        onPreview={onPreview}
      />
    </div>
  );
};
