import React, { useEffect, useMemo, useState } from 'react';
import { form, Icon } from '@cool/cool-ui';
import SelectorDialog from '../SelectorDialog';

import styles from './index.module.scss';
import { usePersistFn, useMount } from 'cool-hooks';
import services from '../../../../../services';
import { IGroupOfficeAccountItem, IGroupOfficeAccountList } from '../../models/OfficialAccount';

function OfficialAccountSelector() {
  const [menuChoseIdx, setMenuChoseIdx] = useState(-1);
  const [choseIds, setChoseIds] = useState<number[]>([]);
  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const list = useMemo(() => {
    const result: IGroupOfficeAccountItem[] = [
      { id: -1, name: '所有', officialInfoList: [], masterId: 0 },
      ...state.list,
    ];

    state.list.forEach((item) => {
      item.officialInfoList.forEach((childItem) => {
        result[0].officialInfoList.push(childItem);
      });
    });

    return result;
  }, [state.list]);

  const currentPageSelectedCount = useMemo(() => {
    if (!list.length || menuChoseIdx === -1) return 0;
    const currentList = list[menuChoseIdx];

    return currentList.officialInfoList.filter((item) => choseIds.includes(item.id)).length;
  }, [choseIds, menuChoseIdx, list]);

  const isCurrentPageAllSelected = useMemo(() => {
    if (!list.length || menuChoseIdx === -1 || !list[menuChoseIdx].officialInfoList.length) return false;

    return currentPageSelectedCount === list[menuChoseIdx].officialInfoList.length;
  }, [currentPageSelectedCount, menuChoseIdx, list]);

  const initData = usePersistFn(async () => {
    const res = await services.groupOfficial.getList();
    setState(res);
  });

  const handleChoseItem = usePersistFn((id: number) => {
    const idIdx = choseIds.indexOf(id);
    if (idIdx > -1) {
      setChoseIds((prevState) => {
        const nextState = [...prevState];
        nextState.splice(idIdx, 1);

        return nextState;
      });
    } else {
      setChoseIds((prevState) => [...prevState, id]);
    }
  });

  const handleSelectAll = usePersistFn(() => {
    const currentList = list[menuChoseIdx];

    if (isCurrentPageAllSelected) {
      setChoseIds((prevState) => {
        const nextState: number[] = [];

        currentList.officialInfoList.forEach((item) => {
          if (prevState.indexOf(item.id) === -1) {
            nextState.push(item.id);
          }
        });

        return nextState;
      });

      return;
    }

    setChoseIds((prevState) => {
      const nextState = [...prevState];

      currentList.officialInfoList.forEach((item) => {
        if (!prevState.includes(item.id)) {
          nextState.push(item.id);
        }
      });

      return nextState;
    });
  });

  useEffect(() => {
    if (menuChoseIdx === -1 && list.length) {
      setMenuChoseIdx(0);
    }
  }, [list.length, menuChoseIdx]);

  useMount(() => {
    initData();
  });

  return (
    <SelectorDialog
      aside={
        <ul className={styles.MenuList}>
          {/* <li className={`${styles.MenuItem} ${menuChoseIdx === 0 && styles.MenuItemChose}`}>全部公众号 (0/10)</li> */}
          {list.map((item, itemIdx) => (
            <li
              className={`${styles.MenuItem} ${menuChoseIdx === itemIdx && styles.MenuItemChose}`}
              key={item.id}
              onClick={() => {
                setMenuChoseIdx(itemIdx);
              }}
            >
              {item.name} ({item.officialInfoList.filter((childItem) => choseIds.includes(childItem.id)).length}/
              {item.officialInfoList.length})
            </li>
          ))}
        </ul>
      }
      asideTop={
        <form.Search
          placeholder="输入公众号名称"
          shape="simple"
          size="large"
          buttonProps={{ iconSize: 'small' }}
          style={{
            width: '208px',
          }}
        />
      }
    >
      <div className={styles.Selector}>
        <div className={`${styles.ListWrapper} scroll-bar-pretty`}>
          <ul className={styles.List}>
            {list[menuChoseIdx]?.officialInfoList.map((item) => (
              <li
                className={`${styles.Item} ${choseIds.indexOf(item.id) > -1 && styles.ItemChose}`}
                key={item.id}
                onClick={() => {
                  handleChoseItem(item.id);
                }}
              >
                <i className={styles.ItemRadio}>
                  <Icon type="select" className={styles.ItemRadioIcon} />
                </i>
                <i
                  className={styles.ItemAvatar}
                  style={{
                    backgroundImage: `url(${item.headImg})`,
                  }}
                />
                <b className={styles.ItemName}>{item.nickname}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.SelectorFooter}>
          <form.Radio label="全选" checked={isCurrentPageAllSelected} onClick={handleSelectAll} />
        </div>
      </div>
    </SelectorDialog>
  );
}

export default OfficialAccountSelector;
