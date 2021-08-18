import usePermissionState from '@/layouts/BasicLayout/hooks/usePermissionState';
import useUserInfoEdit from '@/layouts/BasicLayout/hooks/useUserInfoEdit';
import UserStore from '@/subtree/shared/src/store/User';
import { Icon } from '@cool/cool-ui';
import React from 'react';

import styles from './UserInfo.module.scss';

export default () => {
  const userState = UserStore.useState();
  const { open: editVisible } = usePermissionState({ key: 'setting/account/edit' });
  const { handleEditUserInfo } = useUserInfoEdit();

  return (
    <div className={styles.UserInfo}>
      <div className={styles.UserInfoTop}>
        <b className={styles.UserInfoNickname}>
          {`${userState.userInfo.accountInfo.nickname}${
            userState.userInfo.roleInfo.name ? `(${userState.userInfo.roleInfo.name})` : ''
          }`}
        </b>
        {editVisible && (
          <Icon
            className="ml1n"
            style={{ transform: 'translate3d(0,-5%,0)', cursor: 'pointer' }}
            type="edit"
            size="small"
            onClick={handleEditUserInfo}
          />
        )}
      </div>

      <p className={styles.UserInfoId}>
        ID: {userState.userInfo.accountInfo.id ? userState.userInfo.accountInfo.id : userState.userInfo.id}
      </p>
    </div>
  );
};
