import React, { PropsWithChildren } from 'react';

// Comps
import Nav from '../Nav';
import UserInfo from '../comps/UserInfo';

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
        <UserInfo />
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
