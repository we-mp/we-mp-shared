import React, { PropsWithChildren, useState } from 'react';
import { useMount, useSearchQuery } from 'cool-hooks';
import { appHistory } from '@ice/stark-app';
// import { store } from '@ice/stark-data';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { INavItem } from '../BasicLayout/navConfig';

interface Props {
  nav: INavItem;
  pathname: string;
}

function onItemTap(id: number, pathname: string) {
  // console.log(id, pathname);
  if (pathname.indexOf('/menu/setting') === 0) {
    appHistory.push(`/menu/setting?id=${id}`);
  }
}

function OfficialAccountHelper({ children, pathname }: PropsWithChildren<Props>) {
  const officialAccountState = officialAccountStore.useState();
  const [activeId, setActiveId] = useState(-1);

  return (
    <div className={styles.Layout}>
      <div className={styles.TabNav}>
        {officialAccountState.list.map((item) => {
          return (
            <div
              key={item.id}
              className={`${styles.TabNavItem} ${activeId === item.id && styles.TabNavItemChose}`}
              onClick={() => {
                setActiveId(item.id);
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
