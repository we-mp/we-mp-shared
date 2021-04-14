import React, { PropsWithChildren } from 'react';

// Comps
import Right from './Right';

import styles from './index.module.scss';
import { IAddPushPlanBody } from '@/models/Plan';

export default ({
  isEditing,
  children,
  editable,
  previewOfficialAccountId,
  postState,
  onSave,
}: PropsWithChildren<{
  isEditing: boolean;
  editable: boolean;
  previewOfficialAccountId: number;
  postState: IAddPushPlanBody;
  onSave: () => void;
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
      />
    </div>
  );
};
