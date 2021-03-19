import React from 'react';
import { Balloon } from '@cool/cool-ui';

import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';

export default ({ list }: { list: IOfficeAccountItem[] }) => {
  return (
    <div className={styles.ChoseInfo}>
      <span className={styles.ChoseInfoTitle}>已选择 {list.length}个</span>
      <ul className={styles.ChoseInfoList}>
        {list.map((item) => (
          <Balloon.Tooltip
            key={item.id}
            trigger={
              <li
                className={styles.ChoseInfoItem}
                key={item.id}
                style={{
                  backgroundImage: `url(${item.headImg})`,
                }}
              />
            }
            className="next-tooltip-black"
          >
            {item.nickname}
          </Balloon.Tooltip>
        ))}
      </ul>
    </div>
  );
};
