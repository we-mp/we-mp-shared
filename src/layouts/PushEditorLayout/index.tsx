import { Box } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';
import useDevice from '../../hooks/useDevice';

import styles from './index.module.scss';

export default ({
  top,
  preview,
  children,
}: PropsWithChildren<{
  top: React.ReactElement;
  preview: React.ReactElement;
}>) => {
  const { device } = useDevice();
  return (
    <>
      <div className={styles.Top}>{top}</div>
      <Box
        direction="row"
        justify="center"
        style={{
          background: '#fff',
        }}
        padding={device === 'phone' ? [8, 16] : [24, 40, 100]}
        wrap
      >
        <div className={styles.Center}>{children}</div>
        <div className={styles.Right}>
          <b className={styles.PreviewTitle}>推送内容预览</b>

          <div className={styles.Phone}>
            <div className={styles.PhoneContainer}>{preview}</div>
          </div>
        </div>
      </Box>
    </>
  );
};
