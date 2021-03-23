import { usePersistFn } from 'cool-hooks';
import { Loading, Popconfirm, Button, Message } from '@cool/cool-ui';
import React, { PropsWithChildren, useState } from 'react';

import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

import styles from './index.module.scss';

function LinkCover({
  children,
  visible,
  goSetting,
  onCancelLink,
}: PropsWithChildren<{
  visible: boolean;
  // masterInfo: {
  //   name: string;
  // };
  goSetting?: () => void;
  onCancelLink?: () => void;
}>) {
  return (
    <Loading
      style={{ display: 'block', height: '100%' }}
      className="next-loading-full next-loading-clickable next-loading-opacity-60"
      indicator={
        <div className={styles.LinkCover}>
          <i className={styles.Icon} />
          <p className={styles.Text}>
            影子组内所有公众号将自动保持同步，无需重复设置
            {/* 已关联至
            <span className={styles.TextLink} onClick={goSetting}>
              <Icon
                type="link"
                size={12}
                style={{
                  marginRight: '2px',
                }}
              />
              {masterInfo.name}
            </span>
            ，相关设置将自动同步，无需重复操作 */}
          </p>
          <footer className={styles.Footer}>
            <Popconfirm title="是否取消关联" onConfirm={onCancelLink}>
              <Button type="secondary" size="small">
                取消关联
              </Button>
            </Popconfirm>

            <Button type="primary" size="small" className="ml1n" onClick={goSetting}>
              前往主号设置
            </Button>
          </footer>
        </div>
      }
      visible={visible}
    >
      {children}
    </Loading>
  );
}

export const useLinkCover = () => {
  const [linkState, setLinkState] = useState({
    coverVisible: false,
    masterInfo: {
      id: -1,
      name: '',
    },
  });

  const initLinkState = usePersistFn(async (id: number) => {
    if (id <= 0) return;

    try {
      const { data: res } = await services.linkOfficial.check(id);
      setLinkState({
        coverVisible: res.haveRelation && id !== res.masterInfo.id,
        masterInfo: {
          id: res.masterInfo.id,
          name: res.masterInfo.nickname,
        },
      });
    } catch (err) {
      Message.warning({
        title: err.response.data.message,
        className: 'message-filled',
      });
    }
  });

  const cancelLink = usePersistFn(async (id: number, onSuccess?: () => void) => {
    try {
      await services.linkOfficial.cancel(linkState.masterInfo.id, id);
      initLinkState(id);
      onSuccess?.();
    } catch (err) {
      Message.warning({
        title: err.response.data.message,
        className: 'message-filled',
      });
    }
  });

  return {
    linkState,
    initLinkState,
    cancelLink,
  };
};

export default LinkCover;
