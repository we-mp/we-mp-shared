import LoginPopup from '@/subtree/shared/src/components/LoginPopup';
import UserStore from '@/subtree/shared/src/store/UserStore';
import { Balloon, Button, Icon, Menu } from '@alifd/next';
import { useComponentApi, usePersistFn } from 'cool-hooks';
import React, { PropsWithChildren } from 'react';

import Nav from '../Nav';

import style from './index.module.scss';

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
                <div className={style.Avatar}>
                  <img
                    className={style.AvatarPic}
                    src={
                      userState.userInfo.headImgUrl ||
                      'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg'
                    }
                  />
                  <Icon type="arrow-down" className={style.AvatarMenuIcon} size={12} />
                </div>
              }
              popupStyle={{ padding: 0 }}
            >
              <Menu style={{ border: 'none' }}>
                <Menu.Item onClick={userDispatcher.loginOut}>
                  <Icon size="small" type="exit" className={style.PopMenuItemIcon} />
                  <span className={style.PopMenuItemText}>退出登录</span>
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
