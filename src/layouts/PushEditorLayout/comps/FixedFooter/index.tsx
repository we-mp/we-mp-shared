import React, { PropsWithChildren } from 'react';

// Comps
import Right from './Right';

import styles from './index.module.scss';
import { IAddPushPlanBody, IPushPlanItem } from '@/subtree/shared/src/models/PushPlan';
import { Box } from '@cool/cool-ui';
import useDevice from '@/subtree/shared/src/hooks/useDevice';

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
  const { device } = useDevice();
  return (
    <Box
      direction="row"
      align="center"
      justify="space-between"
      className={styles.fixedFooter}
      wrap={device === 'phone'}
      padding={device === 'phone' ? [8, 12] : [8, 24]}
    >
      <Box
        direction="row"
        align="center"
        className={styles.Left}

        // wrap={device === 'phone'}
      >
        {children}
      </Box>

      <Right
        isEditing={isEditing}
        officialAccountId={previewOfficialAccountId}
        postState={postState}
        planStatus={planStatus}
        onSave={onSave}
        onPreview={onPreview}
      />
    </Box>
  );
};
