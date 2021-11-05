import React, { useState } from 'react';
import { Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';

import services from '@/services';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

// Comps
import FormDialog from '../FormDialog';

export default ({
  onClose,
  onSuccess,
  officialId,
}: {
  onClose?: () => void;
  officialId: number;
  onSuccess?: () => void;
}) => {
  const [value, setValue] = useState('');

  const postAdd = usePersistFn(async (tagName: string) => {
    try {
      await services.tags.add(officialId, tagName);

      Message.success({
        title: '创建成功',
        className: 'message-filled',
        duration: 1200,
      });

      onSuccess?.();
      onClose?.();
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return (
    <FormDialog
      title="新建标签"
      okProps={{
        onClick: () => {
          postAdd(value);
        },
      }}
      cancelProps={{
        onClick: onClose,
      }}
    >
      <FormDialog.OneInputForm label="标签名" placeholder="请输入标签名称" onChange={setValue} />
    </FormDialog>
  );
};
