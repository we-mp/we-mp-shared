import React, { PropsWithChildren } from 'react';

import Nav from '../Nav';

import style from './index.module.scss';

export default ({
  activeIdx,
}: PropsWithChildren<{
  activeIdx: number;
}>) => {
  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <Nav activeIdx={activeIdx} />
        <div className={style.UserInfo}>
          <img className={style.Avatar} src="https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg" />
        </div>
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
