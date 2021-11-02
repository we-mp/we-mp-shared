import { useEffect } from 'react';
import { event } from '@ice/stark-data';
import { appHistory } from '@ice/stark-app';

function onAppHistoryRequestChange({ method, path }: { method: 'push'; path: string; jumpOutside: boolean }) {
  appHistory[method](path);
}

export default () => {
  useEffect(() => {
    event.on('appHistory', onAppHistoryRequestChange);
    return () => {
      event.off('appHistory', onAppHistoryRequestChange);
    };
  }, []);
};
