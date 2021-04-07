import { Balloon, Icon, Menu, Message } from '@alifd/next';
import { usePersistFn } from 'ahooks';
import { history } from 'ice';
import React, { PropsWithChildren } from 'react';

import Nav from '../Nav';

import style from './index.module.scss';

export default ({
  activeIdx,
}: PropsWithChildren<{
  activeIdx: number;
}>) => {
  const handleSignOut = usePersistFn(() => {
    localStorage.removeItem('tokenInfo');
    history.replace('/');
    Message.success({
      title: '退出成功',
      className: 'message-filled',
      duration: 1200,
    });
  });

  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <Nav activeIdx={activeIdx} />
        <div className={style.UserInfo}>
          <Balloon
            triggerType="hover"
            closable={false}
            align="bl"
            trigger={
              <div className={style.Avatar}>
                <img
                  className={style.AvatarPic}
                  src="https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg"
                />
                <Icon type="arrow-down" className={style.AvatarMenuIcon} size={12} />
              </div>
            }
            popupStyle={{ padding: 0 }}
          >
            <Menu style={{ border: 'none' }}>
              <Menu.Item onClick={handleSignOut}>
                <Icon size="small" type="exit" className={style.PopMenuItemIcon} />
                <span className={style.PopMenuItemText}>退出登录</span>
              </Menu.Item>
            </Menu>
          </Balloon>
        </div>
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
