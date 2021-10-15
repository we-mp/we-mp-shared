import { Dialog, Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import catchAndShowError from '../../../libs/catchAndShowError';

const usePushPlanBatchHandle = ({
  onReload,
  handlers,
}: {
  onReload: () => void;
  handlers: {
    batchDelete: (ids: number[]) => void;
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
          await handlers.batchDelete(ids);
          Message.success({ title: '删除成功', className: 'message-filled', duration: 1200 });
          setTimeout(() => {
            onReload();
          }, 1200);
        } catch (err) {
          Message.hide();
          catchAndShowError(err);
        }
      },
    });
  });

  return { handleBatchDelete };
};

export default usePushPlanBatchHandle;
