import React, { PropsWithChildren } from 'react';
import cool from '../../libs/cool';

import styles from './index.module.scss';

export default ({
  top,
  preview,
  children,
}: PropsWithChildren<{
  top: React.ReactElement;
  preview: React.ReactElement;
}>) => {
  const { height: stickyTop } = cool.getNavigateInfo();
  return (
    <>
      <div className={styles.Top} style={{ top: stickyTop }}>
        {top}
      </div>
      <div className={styles.Container}>
        <div className={styles.Center}>{children}</div>
        <div className={styles.Right}>
          <b className={styles.PreviewTitle}>推送内容预览</b>

          <div className={styles.Phone}>
            <div className={styles.PhoneContainer}>{preview}</div>
          </div>
        </div>
      </div>
    </>
  );
};
