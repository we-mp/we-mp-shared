import React, { PropsWithChildren } from 'react';
import styles from './index.module.scss';

export default ({ children, visible }: PropsWithChildren<{ visible?: boolean }>) => {
  return (
    <div className={styles.Box}>
      {visible && (
        <div className={styles.Aside}>
          <i className={styles.Line} />
          <span className={styles.Label}>且</span>
          <i className={styles.Line} />
        </div>
      )}

      <div className={styles.Content}>{children}</div>
    </div>
  );
};
