import React from 'react';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import { Balloon, Button, Icon, Menu, Message } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/User';

// Comps
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';

import styles from './index.module.scss';
import { event } from '@ice/stark-data';
import goAuth from '@/subtree/shared/src/libs/goAuth';
import OfficialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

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
  const officialDispatcher = OfficialAccountStore.useDispatcher();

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
      onOk: async () => {
        await officialDispatcher.initData();
        window.location.reload();
      },
      onCancel: async () => {
        await officialDispatcher.initData();
      },
    });
    event.emit('appHistory', {
      method: 'push',
      path: '/official_account/list',
    });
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
