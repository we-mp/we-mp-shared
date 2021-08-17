import React, { useState } from 'react';
import { event } from '@ice/stark-data';
import { useMount, usePersistFn } from 'cool-hooks';
import { Menu, Icon, Message } from '@cool/cool-ui';

import goAuth from '@/subtree/shared/src/libs/goAuth';

import styles from './Menu.module.scss';
import tokenHelper from '@/libs/token';
import UserStore from '@/subtree/shared/src/store/User';
import { UserSelectorApi } from '@/components/UserSelector';
import usePermission from '@/subtree/shared/src/hooks/usePermission';

function handleLoginOut() {
  // STEP: 清除token
  tokenHelper.clearToken();

  // STEP: 清除adminCode
  window.localStorage.removeItem('adminCode');

  // STEP: 提示成功
  Message.success({
    title: '退出成功',
    className: 'message-filled',
    duration: 1200,
  });

  // STEP: 刷新页面
  setTimeout(() => {
    window.location.reload();
  }, 1200);
}

function handleLoginOutAdmin() {
  // STEP: 清除adminCode
  window.localStorage.removeItem('adminCode');

  // STEP: 提示成功
  Message.success({
    title: '退出管理员模式成功',
    className: 'message-filled',
    duration: 1200,
  });

  // STEP: 刷新页面
  setTimeout(() => {
    window.location.reload();
  }, 1200);
}

export default () => {
  const userState = UserStore.useState();
  const [memberManageVisible, setMemberManageVisible] = useState(false);
  const { checkPermission } = usePermission();

  const handleAccessOfficial = usePersistFn(() => {
    goAuth({
      onOk: () => {
        event.emit('updateOfficialList');
        window.location.reload();
      },
      onCancel: () => {
        event.emit('updateOfficialList');
      },
    });
    event.emit('appHistory', {
      method: 'push',
      path: '/official_account/list',
    });
  });

  const handleAdminSwitchAccount = usePersistFn(() => {
    UserSelectorApi({});
  });

  const handleMemberSetting = usePersistFn(() => {
    event.emit('appHistory', {
      method: 'push',
      path: '/child_account/list',
    });
  });

  const initManageVisible = usePersistFn(async () => {
    if (!userState.userInfo.roleInfo) return;
    const res = await checkPermission(userState.userInfo.roleInfo.id, 'systemSetting/memberManage');
    setMemberManageVisible(res);
  });

  useMount(() => {
    initManageVisible();
  });

  return (
    <Menu className={styles.MorePopupMenu}>
      <Menu.Item onClick={handleAccessOfficial}>
        <Icon type="add" size={14} style={{ marginRight: '12px' }} />
        <span>接入公众号</span>
      </Menu.Item>

      {userState.userInfo.isAdminMode && <Menu.Divider title="超级管理员" />}

      {userState.userInfo.isAdminMode && (
        <Menu.Item onClick={handleAdminSwitchAccount}>
          <Icon type="switch" size={14} style={{ marginRight: '12px' }} />
          <span>切换账号</span>
        </Menu.Item>
      )}

      {userState.userInfo.isAdminMode && !userState.userInfo.isAdmin && (
        <Menu.Item onClick={handleLoginOutAdmin}>
          <Icon type="exit" size={14} style={{ marginRight: '12px' }} />
          <span>退出管理员模式</span>
        </Menu.Item>
      )}

      {memberManageVisible && <Menu.Divider />}
      {memberManageVisible && (
        <Menu.Item onClick={handleMemberSetting}>
          <Icon type="account" size={14} style={{ marginRight: '12px' }} />
          <span>成员管理</span>
        </Menu.Item>
      )}

      <Menu.Divider />

      <Menu.Item onClick={handleLoginOut}>
        <Icon type="exit" size={14} style={{ marginRight: '12px' }} />
        <span>退出登录</span>
      </Menu.Item>
    </Menu>
  );
};
