import { useHistory } from 'ice';
import { Dialog } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import { useEffect, useRef } from 'react';

export default () => {
  const history = useHistory();
  const canLeave = useRef(true);
  const retry = usePersistFn((location, action) => {
    if (action === 'PUSH') {
      history.push(location);
    } else if (action === 'POP') {
      history.push(location);
    } else if (action === 'REPLACE') {
      history.replace(location);
    }
  });

  useEffect(() => {
    const unblock = history.block((location, action) => {
      if (canLeave.current) return;

      Dialog.show({
        title: '确定要离开吗？',
        content: <div style={{ width: '240px' }}>离开后将不会保存当前内容</div>,
        cancelProps: {
          type: 'secondary',
        },
        closeMode: ['mask'],
        onOk() {
          canLeave.current = true;
          retry(location, action);
        },
      });

      return false;
    });

    return () => {
      unblock();
    };
  }, [history, retry, canLeave]);

  useEffect(() => {
    const listener = (ev) => {
      if (canLeave.current) return;
      ev.preventDefault();
      // eslint-disable-next-line no-param-reassign
      ev.returnValue = '';
    };
    window.addEventListener('beforeunload', listener);
    return () => {
      window.removeEventListener('beforeunload', listener);
    };
  }, [canLeave]);

  return [canLeave] as const;
};
