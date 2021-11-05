import React, { useEffect } from 'react';

import useLoginAccount from '@/layouts/BasicLayout/hooks/useLoginAccount';
import UserStore from '@/subtree/shared/src/store/User';
import UserInfo from './UserInfo';
import Menu from './Menu';
import { Card } from '@cool/cool-ui';

function UserInfoPopup() {
  const userState = UserStore.useState();

  const { accountList, initData: initRoleList, changeAccount, createAccount } = useLoginAccount();

  useEffect(() => {
    initRoleList();
  }, [initRoleList, userState.userInfo.accountInfo.nickname]);

  return (
    <Card style={{ boxShadow: '0 5px 20px rgba(0, 0, 0, 0.06)' }} free>
      <UserInfo accountList={accountList} onAccountChange={changeAccount} onAccountCreate={createAccount} />
      <Menu />
    </Card>
  );
}

export default UserInfoPopup;
