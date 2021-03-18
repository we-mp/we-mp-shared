import { Icon } from '@cool/cool-ui';
import { useUnmount } from 'cool-hooks';
import { event } from '@ice/stark-data';
import React, { useEffect, useRef, useState } from 'react';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';

function onItemTap(id: number, pathname: string) {
  event.emit('history', {
    method: 'push',
    // path: `/menu/setting?id=${id}`,
    path: `?id=${id}`,
  });
}

const Tab = ({ pathname, activeId }: { pathname: string; activeId: number }) => {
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
              if (prevState + listRef.current!.clientWidth < listWrapperRef.current!.clientWidth) {
                return listWrapperRef.current!.clientWidth - listRef.current!.clientWidth;
              }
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

export default Tab;
