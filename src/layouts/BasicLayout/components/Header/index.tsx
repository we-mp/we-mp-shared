import { Balloon, Icon, Message } from '@alifd/next';
import { history } from 'ice';
import React, { PropsWithChildren } from 'react';

import Nav from '../Nav';

import style from './index.module.scss';

export default ({
  activeIdx,
}: PropsWithChildren<{
  activeIdx: number;
}>) => {
  function handleSignOut() {
    localStorage.removeItem('tokenInfo');
    history.replace('/');
    Message.success({
      title: '退出成功',
      className: 'message-filled',
      duration: 1200,
    });
  }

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
              <div className={style.PopTrigger}>
                <img
                  className={style.Avatar}
                  src="https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg"
                />
                <i className={style.TriggerDown} />
              </div>
            }
            popupStyle={{ padding: 0 }}
          >
            <ul className={style.PopMenuList}>
              <li className={style.PopMenuItem} onClick={handleSignOut}>
                <Icon size="small" type="exit" className={style.PopMenuItemIcon} />
                <span className={style.PopMenuItemText}>退出登录</span>
              </li>
            </ul>
          </Balloon>
        </div>
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
