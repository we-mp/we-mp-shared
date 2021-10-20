import { Icon, Badge } from '@cool/cool-ui';
import { event } from '@ice/stark-data';
import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';

import { findNavIdx, INavItem } from '@/layouts/BasicLayout/navConfig';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import Tab from './comps/Tab';

import styles from './index.module.scss';
import useBadge from './useBadge';
import useIgnoreAuthPath from '../../hooks/useIgnoreAuthPath';

interface Props {
  nav: INavItem;
  navList: INavItem[];
  pathname: string;
}

const Aside = ({ navList, activeId }: { navList: INavItem[]; activeId: number }) => {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [childActiveIdx, setChildActiveIdx] = useState(-1);

  const { badgeInit, badgeList, initBadgeList, updateFansMessageBadge } = useBadge();

  const isFansNav = useMemo(
    () =>
      navList
        .map((item) => item.name)
        .join('')
        .indexOf('粉丝') > -1,
    [navList],
  );

  useEffect(() => {
    const parentIdx = findNavIdx(location.pathname, navList);
    setActiveIdx(parentIdx);
    if (parentIdx > -1 && navList[parentIdx].child) {
      setChildActiveIdx(findNavIdx(location.pathname, navList[parentIdx].child!));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, navList]);

  useEffect(() => {
    if (!isFansNav) return;
    initBadgeList(navList);
  }, [badgeInit, initBadgeList, isFansNav, navList]);

  useEffect(() => {
    if (!isFansNav || activeId === -1 || !activeId) return;
    updateFansMessageBadge(activeId);
  }, [activeId, activeIdx, isFansNav, navList, updateFansMessageBadge]);

  return (
    <div className={`${styles.Aside}`}>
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
                  if (location.pathname.indexOf(childItem.path) === 0) return;

                  event.emit('history', {
                    method: 'push',
                    jumpOutside: true,
                    path: `${childItem.path}?id=${activeId}`,
                  });
                }}
              >
                <div>
                  <Icon type={childItem.icon} className={styles.MenuItemIcon} size={14} />
                  <span className={styles.MenuItemName}>{childItem.name}</span>
                </div>
                {badgeInit && <Badge className={styles.MenuItemBadge} count={badgeList[itemIdx][childItemIdx]} />}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

function OfficialAccountHelper({ children, navList }: PropsWithChildren<Props>) {
  const [activeId, setActiveId] = useState(-1);
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

  useEffect(() => {
    // eslint-disable-next-line @iceworks/best-practices/recommend-polyfill
    const id = new URLSearchParams(location.search.replace('?', '')).get('id');
    setActiveId(Number(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return (
    <div
      className={styles.Layout}
      style={{
        height: isInIgnoreAuthPath ? '100vh' : 'calc(100vh - 48px)',
      }}
    >
      {!isInIgnoreAuthPath && <Tab activeId={activeId} />}
      <div
        className={styles.Container}
        style={{
          height: isInIgnoreAuthPath ? '100%' : 'calc(100% - 44px)',
        }}
      >
        {!isInIgnoreAuthPath && <Aside navList={navList} activeId={activeId} />}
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
