import React, { PropsWithChildren } from 'react';

// Comps
import Nav from '../Nav';
import UserInfo from '../comps/UserInfo';

import style from './index.module.scss';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';
import { INavItem } from '../../navConfig';

export default ({
  activeIdx,
  navList,
}: PropsWithChildren<{
  activeIdx: number;
  navList: INavItem[];
}>) => {
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

  return (
    <div style={{ display: isInIgnoreAuthPath ? 'none' : 'block' }}>
      <header className={style.Header}>
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <Nav activeIdx={activeIdx} navList={navList} />
        <UserInfo />
      </header>
      <div className={style.Placeholder} />
    </div>
  );
};
