import { Overlay } from '@cool/cool-ui';
import { useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';
import styles from './index.module.scss';

export interface IManagerNavItem {
  value: string;
  label: string;
}

export interface IManagerProps {
  title?: string;
  navList: IManagerNavItem[];
  currentNav: string;
  rightHeader?: React.ReactNode;
  listView?: React.ReactNode;
  onNavItemTap?: (itemIdx: number) => void;
}

const Manager = ({
  title,
  navList,
  currentNav,
  rightHeader,
  listView,
  onNavItemTap,
}: PropsWithChildren<IManagerProps>) => {
  const [visible, setVisible] = useState(false);

  useMount(() => {
    setVisible(true);
  });

  return (
    <Overlay
      align="cc cc"
      visible={visible}
      animation={{ in: 'zoomIn', out: 'zoomOut' }}
      hasMask
      disableScroll
      onRequestClose={(type) => {
        if (type === 'maskClick') {
          setVisible(false);
        }
      }}
    >
      <div className={styles.Manager}>
        <div className={styles.Left}>
          <nav className={styles.Nav}>
            {navList.map((navItem, navIndex) => {
              return (
                <a
                  key={navItem.value}
                  className={`${styles.NavItem} ${currentNav === navItem.value ? styles.NavItemActive : ''}`}
                  onClick={() => {
                    onNavItemTap && onNavItemTap(navIndex);
                  }}
                >
                  {navItem.label}
                </a>
              );
            })}
          </nav>
        </div>
        <div className={styles.Right}>
          <div className={styles.RightHeader}>
            <b className={styles.RightTitle}>{title ?? '管理器'}</b>
            {rightHeader}
          </div>
          <div className={styles.RightListView}>{listView}</div>
        </div>
      </div>
    </Overlay>
  );
};

export default Manager;
