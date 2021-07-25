import { Balloon } from '@cool/cool-ui';
import React, { MouseEventHandler } from 'react';

import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';

export default ({
  item,
  activeId,
  onItemTap,
}: {
  item: IOfficeAccountItem;
  activeId: number;
  onItemTap: MouseEventHandler<HTMLDivElement>;
}) => {
  return (
    <Balloon.Tooltip
      align="t"
      delay={800}
      className="next-tooltip-black"
      trigger={
        <div
          className={`${styles.TabNavItem} ${activeId === item.id && styles.TabNavItemChose}`}
          onClick={onItemTap}
          data-id={item.id}
        >
          <i
            className={styles.TabNavItemAvatar}
            style={{
              backgroundImage: `url(${item.headImg})`,
            }}
          />
          <span className={styles.TabNavItemNickname}>{item.nickname}</span>
          <i className={styles.TabNavItemSplit} />
        </div>
      }
    >
      {item.nickname}
    </Balloon.Tooltip>
  );
};
