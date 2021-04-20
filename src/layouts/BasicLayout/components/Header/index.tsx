import React, { PropsWithChildren } from 'react';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import { Balloon, Button, Icon, Menu } from '@cool/cool-ui';

import UserStore from '@/subtree/shared/src/store/UserStore';

// Comps
import Nav from '../Nav';
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';

import style from './index.module.scss';

const Avatar = () => {
  const userState = UserStore.useState();
  return (
    <div className={style.Avatar}>
      <img
        referrerPolicy="no-referrer"
        className={style.AvatarPic}
        src={userState.userInfo.headImgUrl || 'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg'}
      />
      <Icon type="arrow-down" className={style.AvatarMenuIcon} size={12} />
    </div>
  );
};

export default ({
  activeIdx,
}: PropsWithChildren<{
  activeIdx: number;
}>) => {
  const userState = UserStore.useState();
  const userDispatcher = UserStore.useDispatcher();

  const [loginApi, loginApiPlaceholder] = useComponentApi(LoginPopup, {});

  const handleLoginIn = usePersistFn(() => {
    loginApi.show({
      onSuccess: () => {
        // STEP: 暂时直接刷新页面
        location.reload();
      },
    });
  });

  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <Nav activeIdx={activeIdx} />
        <div className={style.UserInfo}>
          {userState.isLogin ? (
            <Balloon
              triggerType="hover"
              closable={false}
              align="bl"
              trigger={
                <div>
                  <Avatar />
                </div>
              }
              popupClassName={style.MorePopup}
              offset={[-10, 0]}
            >
              <Menu style={{ border: 'none', padding: '4px 0' }}>
                <Menu.Item onClick={userDispatcher.loginOut}>
                  <Icon type="exit" size={14} style={{ marginRight: '8px' }} />
                  退出登录
                </Menu.Item>
              </Menu>
            </Balloon>
          ) : (
            <Button type="primary" onClick={handleLoginIn}>
              注册登录
            </Button>
          )}
        </div>
      </header>
      <div className={style.Placeholder} />
      {loginApiPlaceholder}
    </>
  );
};
