import { Box, Icon } from '@cool/cool-ui';
import React, { ReactNode } from 'react';

import styles from './index.module.scss';

export default ({
  right,
  title,
  back,
  left,
  onBack,
}: {
  title?: string | ReactNode;
  right?: ReactNode;
  left?: ReactNode;
  back?: boolean;
  onBack?: () => void;
}) => {
  return (
    <Box
      direction="row"
      align="center"
      justify="space-between"
      padding={[0, 16]}
      style={{
        minHeight: '64px',
      }}
      wrap
    >
      <Box
        direction="row"
        align="center"
        style={{
          minHeight: '36px',
        }}
        wrap
      >
        {back && (
          <div className={styles.BtnBack} onClick={onBack}>
            <Icon
              type="arrow-left"
              size={12}
              style={{
                opacity: 0.8,
              }}
            />
          </div>
        )}
        <h2 className={styles.Title}>{title}</h2>
        {left}
      </Box>

      <div
        style={{
          textAlign: 'right',
        }}
      >
        {right}
      </div>
    </Box>
  );
};
