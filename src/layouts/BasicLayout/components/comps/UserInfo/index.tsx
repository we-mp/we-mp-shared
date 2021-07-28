import React from 'react';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import { Balloon, Button, Dialog, Icon, Menu, Message } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';

import styles from './index.module.scss';
import { event } from '@ice/stark-data';
import tokenHelper from '@/libs/token';

function goAuth(callback?: () => void) {
  const baseURL = '/api/wx/auth';
  const targetURL = `${baseURL}?token=Bearer%20${tokenHelper.token}`;

  window.open(targetURL, '_blank');

  Dialog.confirm({
    title: '是否已授权？',
    content: '请在新页面中扫码授权公众号权限，以便我们为你提供服务',
    okProps: {
      children: '已授权',
    },
    onOk: () => {
      window.location.reload();
    },
  });
}

const Avatar = () => {
  const userState = UserStore.useState();
  return (
    <div className={styles.Avatar}>
      <img
        referrerPolicy="no-referrer"
        className={styles.AvatarPic}
        src={userState.userInfo.headImgUrl || 'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg'}
      />
      <Icon type="arrow-down" className={styles.AvatarMenuIcon} size={12} />
    </div>
  );
};

export default () => {
  const userState = UserStore.useState();

  const [loginApi, loginApiPlaceholder] = useComponentApi(LoginPopup, {});

  const handleLoginOut = usePersistFn(() => {
    localStorage.removeItem('tokenInfo');

    Message.success({
      title: '退出成功',
      className: 'message-filled',
      duration: 1200,
    });
    setTimeout(() => {
      window.location.reload();
    }, 1200);
  });

  const handleLoginIn = usePersistFn(() => {
    loginApi.show({
      onSuccess: () => {
        // STEP: 暂时直接刷新页面
        location.reload();
      },
    });
  });

  const handleAccessOfficial = usePersistFn(() => {
    event.emit('appHistory', {
      method: 'push',
      path: '/official_account/list',
    });
    goAuth();
  });

  return (
    <>
      <div className={styles.UserInfo}>
        {userState.userInfo.id ? (
          <Balloon
            triggerType="hover"
            closable={false}
            align="bl"
            trigger={
              <div>
                <Avatar />
              </div>
            }
            popupClassName={styles.MorePopup}
            offset={[-10, 0]}
          >
            <Menu style={{ border: 'none', padding: '4px 0' }} className={styles.MorePopupMenu}>
              <Menu.Item className={styles.MorePopupNickname}>{userState.userInfo.nickname}</Menu.Item>
              <Menu.Divider />
              <Menu.Item onClick={handleAccessOfficial}>
                <Icon type="add" size={14} style={{ marginRight: '12px' }} />
                <span>接入公众号</span>
              </Menu.Item>
              <Menu.Item onClick={handleLoginOut}>
                <Icon type="exit" size={14} style={{ marginRight: '12px' }} />
                <span>退出登录</span>
              </Menu.Item>
            </Menu>
          </Balloon>
        ) : (
          <Button type="primary" onClick={handleLoginIn}>
            注册登录
          </Button>
        )}
      </div>
      {loginApiPlaceholder}
    </>
  );
};
