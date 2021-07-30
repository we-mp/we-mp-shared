import UserStore from '@/subtree/shared/src/store/User';
import React from 'react';

import styles from './UserInfo.module.scss';

export default () => {
  const userState = UserStore.useState();

  return (
    <div className={styles.UserInfo}>
      <b className={styles.UserInfoNickname}>{userState.userInfo.nickname}</b>
      <p className={styles.UserInfoId}>ID: {userState.userInfo.id}</p>
    </div>
  );
};
