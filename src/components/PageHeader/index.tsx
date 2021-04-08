import React, { ReactNode } from 'react';

import styles from './index.module.scss';

export default ({ right }: { right?: ReactNode }) => {
  return (
    <header className={styles.Header}>
      <div className={styles.Container}>
        <h2 className={styles.Title}>粉丝列表</h2>
        <div className={styles.right}>{right}</div>
      </div>
    </header>
  );
};
