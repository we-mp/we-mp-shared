import FormDialog from '@/subtree/shared/src/components/FormDialog';
import createApiWrapper from 'cool-hooks/es/createComponentApi';
import React, { forwardRef, PropsWithChildren, useState } from 'react';
import { form, Message } from '@cool/cool-ui';
import { usePersistFn, useRequest } from 'cool-hooks';
import services from '@/services';
import catchAndShowError from '../../libs/catchAndShowError';

interface IProps {
  id: number;
  name: string;
  onSuccess?: (value: string) => void;
  onClose?: () => void;
}

const NameEditPop = ({ id, name, onClose, onSuccess }: PropsWithChildren<IProps>) => {
  const [value, setValue] = useState(name);

  const { run: submitEdit, loading } = useRequest(
    async () => {
      return await services.media.putImageName(id, value);
    },
    {
      manual: true,
      onSuccess: () => {
        onSuccess?.(value);
        onClose?.();
      },
      onError: catchAndShowError,
    },
  );

  const handleOkTap = usePersistFn(() => {
    if (!value) {
      Message.warning({
        title: '图片名称不能为空',
        className: 'message-filled',
        duration: 1200,
      });
      return;
    }

    submitEdit();
  });

  return (
    <FormDialog
      title="修改图片名称"
      okProps={{
        loading,
        onClick: handleOkTap,
      }}
      cancelProps={{
        onClick: onClose,
      }}
    >
      <div style={{ margin: '0 24px 24px' }}>
        <form.Input style={{ width: '100%' }} value={value} placeholder="请输入图片名称" onChange={setValue} />
      </div>
    </FormDialog>
  );
};

const EditNamePopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <NameEditPop {...props} />;
});

export const NameEditPopApi = createApiWrapper(EditNamePopRef);

export default NameEditPop;
