import React, { PropsWithChildren } from 'react';

// Comps
import Right from './Right';

import styles from './index.module.scss';
import { IPushPlanItem } from '@/subtree/shared/src/models/PushPlan';
import { Box } from '@cool/cool-ui';
import useDevice from '@/subtree/shared/src/hooks/useDevice';

export default ({
  isEditing,
  children,
  extraButtons,
  planStatus,
  onSave,
}: PropsWithChildren<{
  isEditing: boolean;
  extraButtons?: React.ReactNode;
  planStatus: IPushPlanItem['status'];
  onSave: () => void;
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

      <Right isEditing={isEditing} planStatus={planStatus} onSave={onSave}>
        {extraButtons}
      </Right>
    </Box>
  );
};
