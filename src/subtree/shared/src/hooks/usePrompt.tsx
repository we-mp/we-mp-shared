import { useHistory } from 'ice';
import { Dialog } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React, { useEffect, useRef } from 'react';
import { Action, History, Location } from 'history';

type Blocker = (location: Location, action: Action) => void;

export default (blockCallback?: Blocker) => {
  const history = useHistory() as History;
  const canLeave = useRef(true);
  const retry = usePersistFn<Blocker>((location, action) => {
    switch (action) {
      case Action.Push:
        history.push(location);
        break;

      case Action.Replace:
        history.replace(location);
        break;

      case Action.Pop:
        history.push(location);
        break;

      default:
        break;
    }
  });

  const initialBlockCallback: Blocker = usePersistFn((location, action) => {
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

  useEffect(() => {
    const unblock = history.block(blockCallback ?? initialBlockCallback);

    return () => {
      unblock();
    };
  }, [history, blockCallback, initialBlockCallback]);

  useEffect(() => {
    const listener = (ev: BeforeUnloadEvent) => {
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

  return [canLeave, retry] as const;
};
