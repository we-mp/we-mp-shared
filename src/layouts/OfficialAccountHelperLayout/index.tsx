import React, { PropsWithChildren, useEffect, useMemo, useRef, useState } from 'react';

import { event } from '@ice/stark-data';
import queryString from 'querystring';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { findNavIdx, INavItem } from '../BasicLayout/navConfig';
import { Icon } from '@alifd/next';
import { appHistory } from '@ice/stark';
import { useUnmount } from 'ahooks';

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
}

const Nav = ({ pathname, activeId }: { pathname: string; activeId: number }) => {
  const officialAccountState = officialAccountStore.useState();

  const [slideX, setSlideX] = useState(0);
  const [showController, setShowController] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const listWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowController(listRef.current?.clientWidth > listWrapperRef.current?.clientWidth);
  }, [officialAccountState]);

  useUnmount(() => {
    listRef.current = null;
    listWrapperRef.current = null;
  });

  return (
    <div
      className={`${styles.TabNavWrapper} ${showController && styles.TabNavWrapperWithController}`}
      ref={listWrapperRef}
    >
      <div
        className={styles.TabNav}
        style={{
          transform: `translate3d(${slideX}px,0,0)`,
        }}
        ref={listRef}
      >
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
      <div className={styles.TabNavController}>
        <div
          className={styles.TabNavControllerBtn}
          onClick={() => {
            setSlideX((prevState) => {
              if (prevState >= -100) return 0;
              return prevState + 100;
            });
          }}
        >
          <Icon type="arrow-left" size={14} />
        </div>
        <div
          className={styles.TabNavControllerBtn}
          onClick={() => {
            setSlideX((prevState) => {
              if (prevState + listRef.current!.clientWidth < listWrapperRef.current!.clientWidth)
                return listWrapperRef.current!.clientWidth - listRef.current!.clientWidth;
              return prevState - 100;
            });
          }}
        >
          <Icon type="arrow-right" size={14} />
        </div>
      </div>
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, navList]);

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
                  if (location.pathname.indexOf(childItem.path) === 0) return;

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
