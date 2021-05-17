import React from 'react';
import { Balloon } from '@cool/cool-ui';

import { IGroupOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';

export default ({
  item,
  choseIds,
  isChose,

  onItemTap,
}: {
  item: IGroupOfficeAccountItem;
  choseIds: number[];
  isChose: boolean;
  onItemTap: () => void;
  // eslint-disable-next-line react/no-unused-prop-types
  key?: string | number;
}) => {
  return (
    <li
      className={`${styles.MenuItem} ${isChose && styles.MenuItemChose}`}
      key={item.id}
      onClick={onItemTap}
      style={{
        display: item.officialInfoList.length ? 'flex' : 'none',
      }}
    >
      <b
        style={{
          fontWeight: 500,
        }}
      >
        {item.name}
      </b>
      <Balloon.Tooltip
        className="next-tooltip-black"
        trigger={
          <span
            className={styles.GroupSectionType}
            style={{
              display: item.masterId > 0 ? 'block' : 'none',
              background: '#ECC043',
              color: '#FFFFFF',
              borderColor: '#ECC043',
              margin: 0,
            }}
          >
            影
          </span>
        }
      >
        影子组内的所有账号将自动保持同步设置
      </Balloon.Tooltip>
      <span style={{ margin: '0 0 0 4px', display: 'inline-block' }}>
        ({item.officialInfoList.filter((childItem) => choseIds.includes(childItem.id)).length}/
        {item.officialInfoList.length})
      </span>
    </li>
  );
};
