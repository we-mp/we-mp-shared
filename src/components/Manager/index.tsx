import { Overlay } from '@alifd/next';
import { useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';
import styles from './index.module.scss';

export interface IManagerNavItem {
  id: number;
  label: string;
}

export interface IManagerProps {
  leftChildren?: React.ReactNode;
  rightHeaderChildren?: React.ReactNode;
  rightListViewChildren?: React.ReactNode;
}

const Manager = ({ leftChildren, rightHeaderChildren, rightListViewChildren }: PropsWithChildren<IManagerProps>) => {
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
        <div className={styles.Left}>{leftChildren}</div>
        <div className={styles.Right}>
          <div className={styles.RightHeader}>{rightHeaderChildren}</div>
          <div className={styles.RightListView}>{rightListViewChildren}</div>
        </div>
      </div>
    </Overlay>
  );
};

export default Manager;
