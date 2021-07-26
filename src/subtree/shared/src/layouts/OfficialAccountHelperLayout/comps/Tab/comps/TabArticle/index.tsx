import { Balloon } from '@cool/cool-ui';
import React, { MouseEventHandler, useState } from 'react';

import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';
import './index.scss';

export default ({
  item,
  activeId,
  isHovering,
  onItemTap,
  onItemHover,
}: {
  item: IOfficeAccountItem;
  activeId: number;
  isHovering: boolean;
  onItemTap: MouseEventHandler<HTMLDivElement>;
  onItemHover: (hover: boolean) => void;
}) => {
  return (
    <Balloon
      align="t"
      className="next-tooltip-black"
      closable={false}
      delay={isHovering ? 0 : 800}
      onVisibleChange={onItemHover}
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
    </Balloon>
  );
};
