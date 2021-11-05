import React, { useEffect } from 'react';
import { Balloon, Box, Button, Divider, Icon } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import Menu from './Menu';
import Avatar from './Avatar';
import UserInfo from './UserInfo';

import styles from './index.module.scss';
import cool from '@/subtree/shared/src/libs/cool';
import useLoginAccount from '@/layouts/BasicLayout/hooks/useLoginAccount';
import UserWalletInfo from './UserWalletInfo';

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

const UserWallet = () => {
  return (
    <Balloon
      align="bl"
      needAdjust
      autoFocus={false}
      closable={false}
      offset={[-10, 0]}
      triggerType="hover"
      trigger={<Icon size="medium" type="rmb" style={{ opacity: 0.5 }} />}
      popupClassName={styles.WalletMorePopup}
    >
      <UserWalletInfo />
    </Balloon>
  );
};

export default () => {
  const userState = UserStore.useState();

  return (
    <div className={styles.UserInfoWrapper}>
      {userState.userInfo.id ? (
        <Box direction="row" align="center">
          <UserWallet />
          <Divider direction="ver" style={{ height: '28px' }} />
          <UserAvatar />
        </Box>
      ) : (
        <Button type="primary" onClick={cool.showLoginPopup}>
          注册登录
        </Button>
      )}
    </div>
  );
};
