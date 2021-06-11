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
    <>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        {isInIgnoreAuthPath ? null : <Nav activeIdx={activeIdx} />}
        {isInIgnoreAuthPath ? null : <UserInfo />}
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
