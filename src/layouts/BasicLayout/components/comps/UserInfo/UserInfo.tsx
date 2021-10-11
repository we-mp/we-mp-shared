import usePermissionState from '@/layouts/BasicLayout/hooks/usePermissionState';
import useUserInfoEdit from '@/layouts/BasicLayout/hooks/useUserInfoEdit';
import { IUserAccountInfo, IUserRoleInfo } from '@/subtree/shared/src/models/User';
import UserStore from '@/subtree/shared/src/store/User';
import { Icon, form } from '@cool/cool-ui';
import React from 'react';

import styles from './UserInfo.module.scss';

const { Select } = form;

export default ({
  accountList,
  onAccountChange,
}: {
  accountList: Array<{ account: IUserAccountInfo; role: IUserRoleInfo }>;
  onAccountChange: (accountId: number) => void;
}) => {
  const userState = UserStore.useState();
  const { open: editVisible } = usePermissionState({ key: 'setting/account/edit' });
  const { handleEditUserInfo } = useUserInfoEdit();

  return (
    <div className={styles.UserInfo}>
      <div className={styles.UserInfoTop}>
        <b className={styles.UserInfoNickname}>{userState.userInfo.accountInfo.nickname}</b>
        {userState.userInfo.roleInfo.name && (
          <span className={styles.RoleName}>{userState.userInfo.roleInfo.name}</span>
        )}

        {editVisible && (
          <Icon
            className={`ml1n ${styles.EditIcon}`}
            type="edit-pen"
            size={12}
            onClick={handleEditUserInfo}
            title="修改昵称"
          />
        )}
      </div>

      <p className={styles.UserInfoId}>
        ID: {userState.userInfo.accountInfo.id ? userState.userInfo.accountInfo.id : userState.userInfo.id}
      </p>

      <Select
        size="medium"
        label="当前账号:"
        style={{ width: '100%' }}
        className="mt2n"
        value={userState.userInfo.accountInfo.id}
        dataSource={accountList.map((item) => ({
          label: item.account.nickname,
          value: item.account.id,
          roleName: item.role.name,
        }))}
        itemRender={(item) => {
          return (
            <span style={{ display: 'flex', alignItems: 'center' }}>
              <span>{item.label}</span>
              {item.roleName && <span className={styles.RoleName}>{item.roleName}</span>}
            </span>
          );
        }}
        autoWidth={false}
        autoFocus={false}
        onChange={(val) => {
          onAccountChange(val);
        }}
      />
    </div>
  );
};
