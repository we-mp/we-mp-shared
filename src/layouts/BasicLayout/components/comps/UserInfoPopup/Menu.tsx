import React from 'react';
import { event } from '@ice/stark-data';
import { usePersistFn } from 'cool-hooks';
import { Menu, Icon, Message } from '@cool/cool-ui';

import goAuth from '@/subtree/shared/src/libs/goAuth';

import tokenHelper from '@/libs/token';
import usePermissionState from '@/layouts/BasicLayout/hooks/usePermissionState';

function handleLoginOut() {
  // STEP: 清除token
  tokenHelper.clearToken();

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

export default () => {
  const { open: memberManageVisible } = usePermissionState({ key: 'systemSetting/memberManage' });
  const { open: accessOfficialVisible } = usePermissionState({ key: 'systemSetting/officialManage/accessOfficial' });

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

  const handleMemberSetting = usePersistFn(() => {
    event.emit('appHistory', {
      method: 'push',
      path: '/child_account/list',
    });
  });

  return (
    <Menu style={{ border: 'none', padding: '4px', background: 'transparent', boxShadow: 'none' }}>
      {accessOfficialVisible && (
        <Menu.Item onClick={handleAccessOfficial} style={{ borderRadius: '4px' }}>
          <Icon type="add" size={14} style={{ marginRight: '12px' }} />
          <span>接入公众号</span>
        </Menu.Item>
      )}

      {memberManageVisible && (
        <Menu.Item onClick={handleMemberSetting} style={{ borderRadius: '4px' }}>
          <Icon type="account" size={14} style={{ marginRight: '12px' }} />
          <span>成员管理</span>
        </Menu.Item>
      )}

      {accessOfficialVisible && <Menu.Divider style={{ margin: '4px 0', opacity: '0.8' }} />}

      <Menu.Item onClick={handleLoginOut} style={{ borderRadius: '4px' }}>
        <Icon type="exit" size={14} style={{ marginRight: '12px' }} />
        <span>退出登录</span>
      </Menu.Item>
    </Menu>
  );
};
