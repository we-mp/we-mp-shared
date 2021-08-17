import usePermissionState from '@/layouts/BasicLayout/hooks/usePermissionState';
import UserStore from '@/subtree/shared/src/store/User';
import React from 'react';

import styles from './UserInfo.module.scss';

export default () => {
  const userState = UserStore.useState();
  const { open: editVisible } = usePermissionState({ key: 'setting/account/edit' });

  return (
    <div className={styles.UserInfo}>
      <b className={styles.UserInfoNickname}>
        {userState.userInfo.accountInfo
          ? `${userState.userInfo.accountInfo.nickname}(${userState.userInfo.roleInfo?.name})`
          : userState.userInfo.nickname}
      </b>
      {editVisible && <div>3423543</div>}
      <p className={styles.UserInfoId}>
        ID: {userState.userInfo.accountInfo ? userState.userInfo.accountInfo.id : userState.userInfo.id}
      </p>
    </div>
  );
};
