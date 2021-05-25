import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { EPushPlanStatus } from '@/subtree/shared/src/models/PushPlanNew';
import { Dialog, Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';

export default ({
  handlers,
  onReload,
}: {
  onReload: () => void;
  handlers: {
    restart: (id: number) => void;
    pause: (id: number) => void;
    delete: (id: number) => void;
  };
}) => {
  const loadingWrapper = usePersistFn(async (handler: () => void) => {
    try {
      Message.loading({ title: '处理中', className: 'message-filled' });
      await handler();
    } catch (err) {
      Message.hide();
      catchAndShowError(err);
    } finally {
      onReload();
    }
  });

  const handlePause = usePersistFn((id: number, status: EPushPlanStatus) => {
    loadingWrapper(async () => {
      if (status === EPushPlanStatus.PAUSE) {
        // CONDI: 如果是暂停状态 => 开启
        await handlers.restart(id);

        Message.success({
          title: '已开启',
          className: 'message-filled',
          duration: 1200,
        });
      } else {
        // CONDI: 如果是开始状态 => 暂停
        await handlers.pause(id);

        Message.success({
          title: '已暂停',
          className: 'message-filled',
          duration: 1200,
        });
      }
    });
  });

  const handleDelete = usePersistFn((id: number) => {
    Dialog.confirm({
      title: '是否删除',
      messageProps: {
        type: 'warning',
      },
      onOk: () => {
        loadingWrapper(async () => {
          await handlers.delete(id);

          Message.success({
            title: '删除成功',
            className: 'message-filled',
            duration: 1200,
          });
        });
      },
    });
  });

  return {
    handleDelete,
    handlePause,
  };
};
