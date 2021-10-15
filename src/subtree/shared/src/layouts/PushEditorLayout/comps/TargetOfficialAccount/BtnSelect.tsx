import React from 'react';
import { Icon } from '@cool/cool-ui';

import styles from './BtnSelect.module.scss';

export default ({ onClick }: { onClick: () => void }) => {
  return (
    <li className={`${styles.TargetItem} ${styles.TargetSelectBtn}`} onClick={onClick}>
      <i className={styles.TargetItemLogo}>
        <Icon type="-right-triangle-copy" size={13} className={styles.TargetItemIconPlus} />
      </i>
    </li>
  );
};
