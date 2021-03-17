import React, { PropsWithChildren, useEffect, useState } from 'react';

import { event } from '@ice/stark-data';
import queryString from 'querystring';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { findNavIdx, INavItem } from '../BasicLayout/navConfig';
import { Icon } from '@alifd/next';
import { appHistory } from '@ice/stark';

interface Props {
  nav: INavItem;
  navList: INavItem[];
  pathname: string;
}

function onItemTap(id: number, pathname: string) {
  event.emit('history', {
    method: 'push',
    // path: `/menu/setting?id=${id}`,
    path: `?id=${id}`,
  });

  // // console.log(id, pathname);
  // if (pathname.indexOf('/menu/setting') === 0) {
  //   event.emit('history', {
  //     method: 'push',
  //     // path: `/menu/setting?id=${id}`,
  //     path: `?id=${id}`,
  //   });
  //   // appHistory.push(`/menu/setting?id=${id}`);
  // }
}

const Nav = ({ pathname, activeId }: { pathname: string; activeId: number }) => {
  const officialAccountState = officialAccountStore.useState();

  return (
    <div className={styles.TabNav}>
      {officialAccountState.list.map((item) => {
        return (
          <div
            key={item.id}
            className={`${styles.TabNavItem} ${activeId === item.id && styles.TabNavItemChose}`}
            onClick={() => {
              // setActiveId(item.id);
              onItemTap(item.id, pathname);
            }}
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
        );
      })}
    </div>
  );
};

const Aside = ({ navList, activeId }: { navList: INavItem[]; activeId: number }) => {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [childActiveIdx, setChildActiveIdx] = useState(-1);

  useEffect(() => {
    const parentIdx = findNavIdx(location.pathname, navList);
    setActiveIdx(parentIdx);
    if (parentIdx > -1 && navList[parentIdx].child) {
      setChildActiveIdx(findNavIdx(location.pathname, navList[parentIdx].child!));
    }
  }, [location.pathname]);

  return (
    <div className={styles.Aside}>
      {navList.map((item, itemIdx) => (
        <div className={styles.MenuArticle} key={item.name}>
          <b className={styles.MenuArticleName}>{item.name}</b>
          <ul className={styles.MenuArticleList}>
            {item.child?.map((childItem, childItemIdx) => (
              <li
                className={`${styles.MenuItem} ${
                  itemIdx === activeIdx && childItemIdx === childActiveIdx ? styles.MenuItemChose : ''
                }`}
                key={childItem.name}
                onClick={() => {
                  event.emit('history', {
                    method: 'push',
                    jumpOutside: true,
                    path: `${childItem.path}?id=${activeId}`,
                  });
                }}
              >
                <Icon type={childItem.icon} className={styles.MenuItemIcon} size={16} />
                <span className={styles.MenuItemName}>{childItem.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

function OfficialAccountHelper({ children, pathname, navList }: PropsWithChildren<Props>) {
  const [activeId, setActiveId] = useState(-1);

  useEffect(() => {
    const { id } = queryString.parse(location.search.replace('?', ''));
    setActiveId(Number(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return (
    <div className={styles.Layout}>
      <Nav pathname={pathname} activeId={activeId} />
      <div className={styles.Container}>
        <Aside navList={navList} activeId={activeId} />
        <div className={styles.Page}>{children}</div>
      </div>
    </div>
  );
}

export default ({ children, ...props }: PropsWithChildren<Props>) => {
  return (
    <officialAccountStore.Provider>
      <OfficialAccountHelper {...props}>{children}</OfficialAccountHelper>
    </officialAccountStore.Provider>
  );
};
