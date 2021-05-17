import React from 'react';
import { Balloon } from '@cool/cool-ui';

import styles from './index.module.scss';

export default ({ isLinkGroup }: { isLinkGroup: boolean }) => {
  return (
    <Balloon.Tooltip
      className="next-tooltip-black"
      trigger={
        <span
          className={styles.GroupSectionType}
          style={{
            display: isLinkGroup ? 'block' : 'none',
            background: '#ECC043',
            color: '#FFFFFF',
            borderColor: '#ECC043',
          }}
        >
          影
        </span>
      }
    >
      影子组内的所有账号将自动保持同步设置
    </Balloon.Tooltip>
  );
};
