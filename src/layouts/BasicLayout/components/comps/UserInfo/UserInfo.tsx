import usePermissionState from '@/layouts/BasicLayout/hooks/usePermissionState';
import useUserInfoEdit from '@/layouts/BasicLayout/hooks/useUserInfoEdit';
import { IUserAccountInfo, IUserRoleInfo } from '@/subtree/shared/src/models/User';
import UserStore from '@/subtree/shared/src/store/User';
import { Icon, form } from '@cool/cool-ui';
import React, { useMemo } from 'react';

import styles from './UserInfo.module.scss';

const { Select } = form;

export default ({
  accountList,
  onAccountChange,
  onAccountCreate,
}: {
  accountList: Array<{ account: IUserAccountInfo; role: IUserRoleInfo }>;
  onAccountChange: (accountId: number) => void;
  onAccountCreate: () => void;
}) => {
  const userState = UserStore.useState();
  const { open: editVisible } = usePermissionState({ key: 'setting/account/edit' });
  const { handleEditUserInfo } = useUserInfoEdit();

  const accountDataSource = useMemo(() => {
    const result = accountList.map((item) => ({
      label: item.account.nickname,
      value: item.account.id,
      roleName: item.role.name,
      isExist: true,
    }));
    const findIndex = accountList.findIndex((item) => item.role.name === '超级管理员');
    if (findIndex < 0) {
      result.push({
        label: userState.userInfo.nickname,
        value: 0,
        roleName: '超级管理员',
        isExist: false,
      });
    }

    return result;
  }, [accountList, userState.userInfo.nickname]);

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
        dataSource={accountDataSource}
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
        onChange={(
          val: number,
          actionType: string,
          item: { label: string; value: number; roleName: string; isExist: boolean },
        ) => {
          if (item.isExist) {
            onAccountChange(val);
            return;
          }

          onAccountCreate();
        }}
      />
    </div>
  );
};
