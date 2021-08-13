import { Checkbox } from '@alifd/next';
import { createComponentApi } from 'cool-hooks';
import { Message } from '@cool/cool-ui';
import React, { forwardRef, PropsWithChildren, useState } from 'react';
import { ILoginAccountItem } from '../../models/login';
import FormDialog from '../FormDialog';
import styles from './index.module.scss';

interface IProps {
  list: ILoginAccountItem[];
  onSuccess?: (item: ILoginAccountItem) => void;
}

const LoginSelectPop = ({ list, onSuccess }: PropsWithChildren<IProps>) => {
  const [selectValue, setSelectValue] = useState<ILoginAccountItem>({
    account: { id: 0, headImgUrl: '', nickname: '', status: false, remark: '' },
    role: { id: 0, accountId: 0, headImgUrl: '', name: '' },
  });

  return (
    <FormDialog
      title="选择登录的主体账号"
      cancelProps={{ style: { display: 'none' } }}
      okProps={{
        onClick: () => {
          if (!selectValue.account.id) {
            Message.warning({
              title: '请选择要登录的主体账号',
              className: 'message-filled',
              duration: 1200,
            });
            return;
          }
          onSuccess?.(selectValue);
        },
      }}
    >
      <div className={styles.PopContainer}>
        <div className={styles.List}>
          {list.map((item) => {
            return (
              <div
                key={item.account.id}
                className={styles.Item}
                onClick={() => {
                  setSelectValue(item);
                }}
              >
                <i className={styles.Avatar} style={{ backgroundImage: `url(${item.account.headImgUrl})` }} />
                <div className={styles.Middle}>
                  <span className={styles.AccountNickname}>{item.account.nickname}</span>
                  <span className={styles.RoleName}>{item.role.name}</span>
                </div>
                <div className={styles.Right}>
                  <Checkbox checked={item.account.id === selectValue.account.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FormDialog>
  );
};

const LoginSelectPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <LoginSelectPop {...props} />;
});

export const LoginSelectPopApi = createComponentApi(LoginSelectPopRef);

export default LoginSelectPop;
