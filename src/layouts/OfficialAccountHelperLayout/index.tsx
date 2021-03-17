import React, { PropsWithChildren, useEffect, useState } from 'react';
import { useMount, useSearchQuery } from 'cool-hooks';
import { appHistory } from '@ice/stark-app';
// import { store } from '@ice/stark-data';
import { event } from '@ice/stark-data';
import queryString from 'querystring';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { INavItem } from '../BasicLayout/navConfig';
import { Icon } from '@alifd/next';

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

const Nav = ({ pathname }: { pathname: string }) => {
  const officialAccountState = officialAccountStore.useState();
  const [activeId, setActiveId] = useState(-1);

  useEffect(() => {
    const { id } = queryString.parse(location.search.replace('?', ''));
    setActiveId(Number(id));
  }, [location.search]);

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
          </div>
        );
      })}
    </div>
  );
};

function OfficialAccountHelper({ children, pathname, navList }: PropsWithChildren<Props>) {
  return (
    <div className={styles.Layout}>
      <Nav pathname={pathname} />
      <div className={styles.Container}>
        <div className={styles.Aside}>
          {navList.map((item) => (
            <div className={styles.MenuArticle} key={item.name}>
              <b className={styles.MenuArticleName}>{item.name}</b>
              <ul className={styles.MenuArticleList}>
                {item.child?.map((childItem) => (
                  <li
                    className={`${styles.MenuItem} ${childItem.name === '关注回复' ? styles.MenuItemChose : ''}`}
                    key={childItem.name}
                  >
                    <Icon type={childItem.icon} className={styles.MenuItemIcon} size={16} />
                    <span className={styles.MenuItemName}>{childItem.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.Page}>{children}</div>
      </div>
    </div>
  );
}

export default ({ children, ...props }: PropsWithChildren<Props>) => (
  <officialAccountStore.Provider>
    <OfficialAccountHelper {...props}>{children}</OfficialAccountHelper>
  </officialAccountStore.Provider>
);
