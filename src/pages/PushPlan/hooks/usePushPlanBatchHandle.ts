import {
  BatchResultPopApi as showBatchResultPop,
  IBatchResultPopInfoItem,
} from '@/subtree/shared/src/components/BatchResultPop';
import { Dialog, Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import catchAndShowError from '../../../libs/catchAndShowError';

const usePushPlanBatchHandle = ({
  onReload,
  handlers,
}: {
  onReload: () => void;
  handlers: {
    batchDelete: (ids: number[]) => Promise<{ list: IBatchResultPopInfoItem[] }>;
    batchRestart: (ids: number[]) => Promise<{ list: IBatchResultPopInfoItem[] }>;
    batchPause: (ids: number[]) => Promise<{ list: IBatchResultPopInfoItem[] }>;
  };
}) => {
  const handleBatchDelete = usePersistFn((ids: number[]) => {
    Dialog.confirm({
      title: '是否删除',
      messageProps: {
        type: 'warning',
      },
      onOk: async () => {
        try {
          Message.loading({ title: '处理中', className: 'message-filled' });
          const res = await handlers.batchDelete(ids);

          showBatchResultPop({
            list: res.list,
            onOk: () => {
              onReload();
            },
          });
        } catch (err) {
          catchAndShowError(err);
        } finally {
          Message.hide();
        }
      },
    });
  });

  const handleBatchRestart = usePersistFn(async (ids: number[]) => {
    try {
      Message.loading({ title: '处理中', className: 'message-filled' });
      const res = await handlers.batchRestart(ids);

      showBatchResultPop({
        list: res.list,
        onOk: () => {
          onReload();
        },
      });
    } catch (err) {
      catchAndShowError(err);
    } finally {
      Message.hide();
    }
  });

  const handleBatchPause = usePersistFn(async (ids: number[]) => {
    try {
      Message.loading({ title: '处理中', className: 'message-filled' });
      const res = await handlers.batchPause(ids);

      showBatchResultPop({
        list: res.list,
        onOk: () => {
          onReload();
        },
      });
    } catch (err) {
      catchAndShowError(err);
    } finally {
      Message.hide();
    }
  });

  return { handleBatchDelete, handleBatchRestart, handleBatchPause };
};

export default usePushPlanBatchHandle;
