import React, { PropsWithChildren } from 'react';

import styles from './index.module.scss';

export default ({
  top,
  preview,
  children,
}: PropsWithChildren<{
  top: React.ReactElement;
  preview: React.ReactElement;
}>) => {
  return (
    <>
      <div className={styles.Top}>{top}</div>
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
