import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';
import { IOfficeAccountItem } from '../../models/OfficialAccount';
import Gallery from './Gallery';
import Manager from '../Manager';
import styles from './index.module.scss';
import { Tab } from '@cool/cool-ui';

export interface IMpNewsManagerProps {
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: Wechat.Message.IMessageMpNewsItem) => void;
  onClose?: () => void;
}

const Nav = (
  <nav className={styles.Nav}>
    <a className={`${styles.NavItem} ${styles.NavItemActive}`}>公众号素材</a>
  </nav>
);

const RightHeader = (
  <div className={styles.RightHeader}>
    <b className={styles.RightTitle}>图文管理器</b>
  </div>
);

const MpNewsManager = forwardRef<{ close: () => void }, PropsWithChildren<IMpNewsManagerProps>>(
  ({ officialAccountList, onItemTap, onClose }, ref) => {
    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        leftChildren={Nav}
        rightHeaderChildren={RightHeader}
        rightListViewChildren={
          <Tab>
            {officialAccountList.map((item) => (
              <Tab.Item title={item.nickname} key={item.id}>
                <Gallery officialAccountId={item.id} onItemTap={onItemTap} />
              </Tab.Item>
            ))}
          </Tab>
        }
      />
    );
  },
);

export default MpNewsManager;

export const IMpNewsManagerApi = createComponentApi(MpNewsManager);
