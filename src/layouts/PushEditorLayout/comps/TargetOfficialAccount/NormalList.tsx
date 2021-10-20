import React from 'react';

import styles from './NormalList.module.scss';

export default ({
  list,
}: {
  list: Array<{
    id: number;
    headImg: string;
    nickname: string;
  }>;
}) => {
  return (
    <>
      {list.map((item) => (
        <li className={`${styles.TargetItem} ${styles.TargetItemWithValue}`} key={item.id}>
          <i
            className={styles.TargetItemLogo}
            style={{
              backgroundImage: `url(${item.headImg})`,
            }}
          />
          <p className={styles.TargetItemText}>{item.nickname}</p>
        </li>
      ))}
    </>
  );
};
