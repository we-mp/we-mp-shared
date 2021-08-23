import React from 'react';
import { Balloon, Button } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import Menu from './Menu';
import Avatar from './Avatar';
import UserInfo from './UserInfo';

import styles from './index.module.scss';
import cool from '@/subtree/shared/src/libs/cool';

const UserAvatar = () => {
  return (
    <Balloon
      align="bl"
      closable={false}
      offset={[-10, 0]}
      triggerType="hover"
      trigger={
        <div>
          <Avatar />
        </div>
      }
      popupClassName={styles.MorePopup}
      // visible
    >
      <>
        <UserInfo />
        <Menu />
      </>
    </Balloon>
  );
};

export default () => {
  const userState = UserStore.useState();

  console.log('1', userState);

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
