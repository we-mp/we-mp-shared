import { Overlay } from '@cool/cool-ui';
import { createComponentApi, useMount, useUnmount } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle, useState } from 'react';
import { IOfficeAccountItem } from '../../models/OfficialAccount';
import styles from './index.module.scss';
import MpListView from './MpListView';

export interface IGraphicManagerProps {
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: Wechat.Message.IMessageMpNewsItem) => void;
  onClose: () => void;
}

const GraphicManager = forwardRef<{ close: () => void }, PropsWithChildren<IGraphicManagerProps>>(
  ({ officialAccountList, onItemTap, onClose }, ref) => {
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    useMount(() => {
      setVisible(true);
    });

    useUnmount(() => {
      console.log('卸载');
    });

    return (
      <Overlay
        align="cc cc"
        visible={visible}
        animation={{ in: 'zoomIn', out: 'zoomOut' }}
        onRequestClose={(type) => {
          if (type === 'maskClick') {
            setVisible(false);
          }
        }}
        disableScroll
        hasMask
      >
        <div className={styles.GraphicManager}>
          <div className={styles.Left}>
            <nav className={styles.Nav}>
              <a className={`${styles.NavItem} ${styles.NavItemActive}`}>公众号素材</a>
            </nav>
          </div>
          <div className={styles.Right}>
            <div>
              <MpListView officialAccountList={officialAccountList} onItemTap={onItemTap} />
            </div>
          </div>
        </div>
      </Overlay>
    );
  },
);

export default GraphicManager;

export const GraphicManagerApi = createComponentApi(GraphicManager);
