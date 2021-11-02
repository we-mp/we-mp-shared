import { NotificationOptions } from '@alifd/next/types/notification';
import { event } from '@ice/stark-data';
import { useEffect } from 'react';
import { Notification } from '@alifd/next';

function onAppNotification(props: NotificationOptions) {
  Notification.open({
    ...props,
  });
}

export default () => {
  useEffect(() => {
    event.on('appNotification', onAppNotification);
    return () => {
      event.off('appNotification', onAppNotification);
    };
  }, []);
};
