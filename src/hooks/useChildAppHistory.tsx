import React, { useEffect } from 'react';
import { usePersistFn } from 'cool-hooks';
import { event } from '@ice/stark-data';
import { appHistory } from '@ice/stark';
import { Dialog } from '@cool/cool-ui';
import { APP_HISTORY_EVENT_KEY } from '../const';

export default ({ canLeave }: { canLeave: boolean }) => {
  const onAppHistoryRequestChange = usePersistFn((payload: { method: 'push'; path: string }) => {
    const { method, path } = payload;

    const next = () => {
      appHistory[method](path);
    };

    if (canLeave) {
      next();
      return;
    }

    Dialog.show({
      title: '确定要离开吗？',
      content: <div style={{ width: '240px' }}>离开后将不会保存当前内容</div>,
      cancelProps: {
        type: 'secondary',
      },
      closeMode: ['mask'],
      onOk: () => {
        next();
      },
    });
  });

  useEffect(() => {
    event.on(APP_HISTORY_EVENT_KEY, onAppHistoryRequestChange);
    return () => {
      event.off(APP_HISTORY_EVENT_KEY, onAppHistoryRequestChange);
    };
  }, [onAppHistoryRequestChange]);
};
