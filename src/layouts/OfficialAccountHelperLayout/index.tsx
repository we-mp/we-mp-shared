import React, { PropsWithChildren, useEffect, useState } from 'react';
import { useMount, useSearchQuery } from 'cool-hooks';
import { appHistory } from '@ice/stark-app';
// import { store } from '@ice/stark-data';
import { event } from '@ice/stark-data';
import queryString from 'querystring';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { INavItem } from '../BasicLayout/navConfig';

interface Props {
  nav: INavItem;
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

function OfficialAccountHelper({ children, pathname }: PropsWithChildren<Props>) {
  const officialAccountState = officialAccountStore.useState();
  const [activeId, setActiveId] = useState(-1);

  useEffect(() => {
    const { id } = queryString.parse(location.search.replace('?', ''));
    setActiveId(Number(id));
  }, [location.search]);

  return (
    <div className={styles.Layout}>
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
      <div className={styles.Container}>{children}</div>
    </div>
  );
}

export default ({ children, ...props }: PropsWithChildren<Props>) => (
  <officialAccountStore.Provider>
    <OfficialAccountHelper {...props}>{children}</OfficialAccountHelper>
  </officialAccountStore.Provider>
);
