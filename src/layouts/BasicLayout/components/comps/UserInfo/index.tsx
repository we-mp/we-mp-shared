import React, { useEffect } from 'react';
import { Balloon, Button } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import Menu from './Menu';
import Avatar from './Avatar';
import UserInfo from './UserInfo';

import styles from './index.module.scss';
import cool from '@/subtree/shared/src/libs/cool';
import useLoginAccount from '@/layouts/BasicLayout/hooks/useLoginAccount';

const UserAvatar = () => {
  const userState = UserStore.useState();
  const { accountList, initData: initRoleList, changeAccount, createAccount } = useLoginAccount();

  useEffect(() => {
    initRoleList();
  }, [initRoleList, userState.userInfo.accountInfo.nickname]);

  return (
    <Balloon
      align="bl"
      autoFocus={false}
      closable={false}
      offset={[-10, 0]}
      triggerType="hover"
      trigger={
        <div>
          <Avatar />
        </div>
      }
      popupClassName={styles.MorePopup}
    >
      <>
        <UserInfo accountList={accountList} onAccountChange={changeAccount} onAccountCreate={createAccount} />
        <Menu />
      </>
    </Balloon>
  );
};

export default () => {
  const userState = UserStore.useState();

  return (
    <div className={styles.UserInfoWrapper}>
      {userState.userInfo.id ? (
        <UserAvatar />
      ) : (
        <Button type="primary" onClick={cool.showLoginPopup}>
          注册登录
        </Button>
      )}
    </div>
  );
};
