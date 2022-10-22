/* eslint-disable @typescript-eslint/indent */
import React, { PropsWithChildren } from 'react';
import { ItemProps } from '@alifd/next/types/menu';
import { Balloon, BalloonProps, Icon, Menu } from '@cool/cool-ui';

import styles from './index.module.scss';

const LeftTooltipBase: BalloonProps = {
  align: 'b',
  className: 'next-tooltip-black',
};

function EditorTop({
  children,
  showBack,
  editorHistory = {},
  moreMenu = [],
  backFunc,
  className,
}: PropsWithChildren<{
  moreMenu?: Array<
    ItemProps & {
      key?: string | number;
      icon?: string;
    }
  >;
  showBack?: boolean;
  editorHistory?: {
    canUndo?: boolean;
    canRedo?: boolean;
    onUndo?: () => void;
    unRedo?: () => void;
  };
  backFunc?: () => void;
  className?: string;
}>) {
  const { canRedo, canUndo, onUndo, unRedo } = editorHistory;
  return (
    <div className={`${styles.EditorTop} ${className}`}>
      <div className={styles.Left}>
        {showBack && (
          <>
            <div
              className={styles.LeftBtn}
              onClick={() => {
                backFunc ? backFunc() : history.go(-1);
              }}
            >
              <Icon type="back-arrow" size={18} className={styles.LeftBtnIcon} />
            </div>
            <i className={styles.TopSpilt} />
          </>
        )}

        <Balloon.Tooltip
          trigger={
            <div className={`${styles.LeftBtn} ${canUndo ? '' : styles.LeftBtnDisabled}`} onClick={onUndo}>
              <Icon type="undo" size={18} className={styles.LeftBtnIcon} />
            </div>
          }
          {...LeftTooltipBase}
        >
          撤销
        </Balloon.Tooltip>

        <Balloon.Tooltip
          trigger={
            <div className={`${styles.LeftBtn} ${canRedo ? '' : styles.LeftBtnDisabled}`} onClick={unRedo}>
              <Icon type="redo" size={18} className={styles.LeftBtnIcon} />
            </div>
          }
          {...LeftTooltipBase}
        >
          重做
        </Balloon.Tooltip>
      </div>
      <div className={styles.Right}>
        {moreMenu.length > 0 && (
          <Balloon
            triggerType="hover"
            closable={false}
            align="bl"
            trigger={<Icon type="ellipsis" className={styles.MoreBtn} size={14} />}
            popupClassName={styles.MorePopup}
          >
            <Menu style={{ border: 'none', padding: '4px 0' }}>
              {moreMenu.map((item) => (
                <Menu.Item key={item.key} {...item}>
                  <Icon type={item.icon} size={14} style={{ marginRight: '8px' }} />{item.children}
                </Menu.Item>
              ))}
            </Menu>
          </Balloon>
        )}
        {children}
      </div>
    </div>
  );
}

export default EditorTop;
