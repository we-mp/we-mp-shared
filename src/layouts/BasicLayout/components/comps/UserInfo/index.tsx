import React from 'react';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import { Balloon, Button, Icon, Menu, Message } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';

import styles from './index.module.scss';
import { event } from '@ice/stark-data';
import goAuth from '@/subtree/shared/src/libs/goAuth';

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

const UserInfo = () => {
  const userState = UserStore.useState();

  return (
    <div className={styles.UserInfo}>
      <b className={styles.UserInfoNickname}>{userState.userInfo.nickname}</b>
      <p className={styles.UserInfoId}>ID: 1</p>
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

  return (
    <>
      <div className={styles.UserInfoWrapper}>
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
            <>
              <UserInfo />
              <Menu style={{ border: 'none', padding: '4px 0', opacity: '0.8' }} className={styles.MorePopupMenu}>
                <Menu.Item onClick={handleAccessOfficial}>
                  <Icon type="add" size={14} style={{ marginRight: '12px' }} />
                  <span>接入公众号</span>
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item onClick={handleLoginOut}>
                  <Icon type="exit" size={14} style={{ marginRight: '12px' }} />
                  <span>退出登录</span>
                </Menu.Item>
              </Menu>
            </>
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
