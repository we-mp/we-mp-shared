import { useEffect } from 'react';
import { event } from '@ice/stark-data';
import report from '@/libs/report';

const onAppReport = (err: any) => {
  setTimeout(() => {
    report.send(err);
  }, 0);
};

export default () => {
  useEffect(() => {
    event.on('appReport', onAppReport);
    return () => {
      event.off('appReport', onAppReport);
    };
  }, []);
};
