import { event } from '@ice/stark-data';
import { useEffect } from 'react';

function onAppWorker(NewWorker: new () => Worker, callback: (result: Worker) => void) {
  const worker = new NewWorker();
  worker.addEventListener('message', (e: { data: { type: string; data: Object } }) => {
    event.emit(e.data.type, e.data.data);
  });
  callback(worker);
}

export default () => {
  useEffect(() => {
    event.on('appWorker', onAppWorker);
    return () => {
      event.off('appWorker', onAppWorker);
    };
  }, []);
};
