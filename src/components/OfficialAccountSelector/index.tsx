import React from 'react';
import { form, Icon } from '@cool/cool-ui';
import SelectorDialog from '../SelectorDialog';

import styles from './index.module.scss';
import { usePersistFn, useMount } from 'cool-hooks';
import services from '../../../../../services';

function OfficialAccountSelector() {
  const menuChoseIdx = 0;
  const choseIds = [1, 3, 4];
  const list = [
    {
      id: 1,
    },
    {
      id: 2,
    },
    {
      id: 3,
    },
    {
      id: 4,
    },
    {
      id: 5,
    },
    {
      id: 6,
    },
    {
      id: 7,
    },
    {
      id: 8,
    },
    {
      id: 9,
    },
    {
      id: 10,
    },
    {
      id: 11,
    },
    {
      id: 12,
    },
    {
      id: 13,
    },
    {
      id: 14,
    },
  ];

  const initData = usePersistFn(async () => {
    const res = await services.groupOfficial.getList();
    console.log(1, res);
  });

  useMount(() => {
    initData();
  });

  return (
    <SelectorDialog
      aside={
        <ul className={styles.MenuList}>
          <li className={`${styles.MenuItem} ${menuChoseIdx === 0 && styles.MenuItemChose}`}>全部公众号 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
          <li className={styles.MenuItem}>分组1 (0/10)</li>
          <li className={styles.MenuItem}>分组2 (0/10)</li>
        </ul>
      }
      asideTop={
        <form.Search
          placeholder="输入公众号名称"
          style={{
            width: '208px',
          }}
        />
      }
    >
      <div className={styles.Selector}>
        <div className={styles.ListWrapper}>
          <ul className={styles.List}>
            {list.map((item) => (
              <li className={`${styles.Item} ${choseIds.includes(item.id) && styles.ItemChose}`} key={item.id}>
                <i className={styles.ItemRadio}>
                  <Icon type="select" className={styles.ItemRadioIcon} />
                </i>
                <i className={styles.ItemAvatar} />
                <b className={styles.ItemName}>外卖券助手</b>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.SelectorFooter}>
          <form.Radio label="全选" />
        </div>
      </div>
    </SelectorDialog>
  );
}

export default OfficialAccountSelector;
