import { Icon } from '@cool/cool-ui';
import React from 'react';

import styles from './index.module.scss';

export default ({
  value,
  list = [],
  onItemTap,
}: {
  value: string;
  list: Array<{
    label: string;
    value: string;
    icon?: string;
    iconColor?: string;
    num: number;
  }>;
  onItemTap: (value: string) => void;
}) => {
  return (
    <div className={styles.StatusRadio}>
      <ul className={styles.List}>
        {list.map((item) => (
          <li
            key={item.value}
            className={`${styles.Item} ${value === item.value ? styles.ItemChose : undefined}`}
            onClick={() => {
              onItemTap(item.value);
            }}
          >
            <span className={styles.ItemTop}>
              {item.icon && (
                <Icon
                  size={12}
                  type={item.icon}
                  className={styles.ItemIcon}
                  style={{
                    color: item.iconColor,
                  }}
                />
              )}

              <b className={styles.ItemName}>{item.label}</b>
            </span>
            <b className={styles.ItemNum}>{item.num}</b>
          </li>
        ))}
      </ul>
    </div>
  );
};
