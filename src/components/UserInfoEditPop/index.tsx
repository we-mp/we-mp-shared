import FormDialog from '@/subtree/shared/src/components/FormDialog';
import createApiWrapper from 'cool-hooks/es/createComponentApi';
import React, { forwardRef, PropsWithChildren, useEffect, useState } from 'react';
import { form, Message } from '@cool/cool-ui';

interface IProps {
  nickname: string;
  onSubmit?: (resultNickname: string) => void;
  onClose?: () => void;
}

const UserInfoEditPop = ({ nickname, onClose, onSubmit }: PropsWithChildren<IProps>) => {
  const [inputNickname, setInputNickname] = useState('');

  useEffect(() => {
    setInputNickname(nickname);
  }, [nickname]);

  return (
    <FormDialog
      title="修改昵称"
      okProps={{
        onClick: () => {
          if (!inputNickname) {
            Message.warning({
              title: '新昵称不能为空',
              className: 'message-filled',
              duration: 1200,
            });
            return;
          }

          onSubmit?.(inputNickname);
          onClose?.();
        },
      }}
      cancelProps={{
        onClick: () => {
          onClose?.();
        },
      }}
    >
      <div style={{ margin: '0 24px 24px' }}>
        <form.Input
          size="large"
          style={{ width: '100%' }}
          value={inputNickname}
          placeholder="请输入新昵称"
          onChange={setInputNickname}
        />
      </div>
    </FormDialog>
  );
};

const UserInfoEditPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <UserInfoEditPop {...props} />;
});

export const UserInfoEditPopApi = createApiWrapper(UserInfoEditPopRef);

export default UserInfoEditPop;
