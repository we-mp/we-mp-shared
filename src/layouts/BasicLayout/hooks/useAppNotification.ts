import { event } from '@ice/stark-data';
import { useEffect } from 'react';

function onAppNotification(callback: () => void) {
  callback();
}

export default () => {
  useEffect(() => {
    event.on('appNotification', onAppNotification);
    return () => {
      event.off('appNotification', onAppNotification);
    };
  }, []);
};
