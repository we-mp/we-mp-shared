import { useMount } from 'cool-hooks';
import { Dialog, Button } from '@cool/cool-ui';
import React, { useState, PropsWithChildren, forwardRef } from 'react';

import officialAccountStore from '../../store/OfficialAccount';

import styles from './index.module.scss';

interface ISelectOfficialAccountProps {
  onClose?: () => void;
  onSubmit?: (choseIds: number[]) => void;
  initialChoseIds?: number[];
}

const SelectOfficialAccount = forwardRef<{}, PropsWithChildren<ISelectOfficialAccountProps>>(
  ({ onClose, onSubmit, initialChoseIds = [] }, ref) => {
    const officialAccountState = officialAccountStore.useState();
    const [choseIds, setChoseIds] = useState<number[]>(initialChoseIds);
    const [visible, setVisible] = useState(false);

    function handleOk() {
      onSubmit?.(choseIds);
      onClose?.();
    }

    function choose(id: number) {
      setChoseIds((prevState) => {
        const nextState = [...prevState];
        if (nextState.indexOf(id) > -1) {
          nextState.splice(nextState.indexOf(id), 1);
        } else {
          nextState.push(id);
        }
        return nextState;
      });
    }

    useMount(() => {
      setVisible(true);
    });

    return (
      <Dialog
        visible={visible}
        footerActions={['cancel', 'ok']}
        closeMode={['mask']}
        footer={
          <div className="p1n">
            <Button
              size="large"
              type="secondary"
              onClick={() => {
                setVisible(false);
              }}
            >
              取 消
            </Button>
            <Button size="large" type="primary" className="ml2n" onClick={handleOk}>
              确 认
            </Button>
          </div>
        }
        afterClose={onClose}
        isFullScreen
      >
        <div className={styles.Box}>
          <b className={styles.Title}>公众号选择器</b>
          <ul className={styles.List}>
            {officialAccountState.list.map((item) => (
              <li
                key={item.id}
                className={`${styles.Item} ${choseIds.indexOf(item.id) > -1 && styles.ItemChoose}`}
                onClick={() => {
                  choose(item.id);
                }}
              >
                <i
                  className={styles.ItemLogo}
                  style={{
                    backgroundImage: `url(${item.headImg})`,
                  }}
                />
                <p className={styles.ItemInfo}>
                  <b className={styles.ItemName}>{item.nickname}</b>
                  <span className={styles.ItemDesc}>已认证服务号</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Dialog>
    );
  },
);

export default SelectOfficialAccount;
