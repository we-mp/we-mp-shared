import React, { PropsWithChildren } from 'react';

// Comps
import Nav from '../Nav';
import UserInfo from '../comps/UserInfo';

import style from './index.module.scss';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';

export default ({
  activeIdx,
}: PropsWithChildren<{
  activeIdx: number;
}>) => {
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

  return (
    <div style={{ display: isInIgnoreAuthPath ? 'none' : 'block' }}>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <Nav activeIdx={activeIdx} />
        <UserInfo />
      </header>
      <div className={style.Placeholder} />
    </div>
  );
};
