import { usePersistFn } from 'cool-hooks';
import { isInIcestark } from '@ice/stark-app';
// import MyWorker from '../workers/fans_sync.worker';
import MyWorker from '../workers/fans_sync.worker.ts?worker&inline';
import { event } from '@ice/stark-data';
import { useState } from 'react';
import { Dialog, Notification } from '@cool/cool-ui';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import tokenHelper from '@/libs/token';
import services from '@/services';

function initWorker(): Promise<Worker> {
  return new Promise((resolve) => {
    if (!isInIcestark()) {
      resolve(new MyWorker());
    } else {
      event.emit('appWorker', MyWorker, (worker: Worker) => {
        resolve(worker);
      });
    }
  });
}

const useFansSync = () => {
  const [isLoading, setIsLoading] = useState(false);

  const startWorkerSyncStatusCheck = usePersistFn(
    async (officialId: number, showSuccessNotice: boolean, onSuccess?: () => void) => {
      const worker = await initWorker();

      worker.postMessage({
        type: 'initSyncStatus',
        data: {
          officialId,
          token: tokenHelper.token,
          baseUrl: window.location.origin,
          showSuccessNotice,
        },
      });

      worker.addEventListener(
        'message',
        (e: {
          data: {
            type: string;
            data: {
              loading: boolean;
              officialId: number;
              title: string;
            };
          };
        }) => {
          if (e.data.type === 'fans/list/loading') {
            setIsLoading(e.data.data.loading);
          } else if (!isInIcestark() && e.data.type === 'appNotification') {
            Notification.open({
              ...e.data.data,
            });
          } else if (e.data.type === 'fans/list/sync/success') {
            onSuccess?.();
          }
        },
      );
    },
  );

  const handleSync = usePersistFn(async (officialId: number, onSuccess?: () => void) => {
    // 点击按钮 => 提交同步 => 开始轮询 =>
    try {
      await services.fans.syncFans([officialId]);
      startWorkerSyncStatusCheck(officialId, true, onSuccess);
      Dialog.alert({
        type: 'alert',
        messageProps: {
          type: 'notice',
        },
        title: '同步粉丝已开始，稍后将自动刷新数据',
        footerActions: ['ok'],
        closeMode: [],
      });
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return {
    isLoading,
    handleSync,
    startWorkerSyncStatusCheck,
  };
};

export default useFansSync;
