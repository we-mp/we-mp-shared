import { INavItem } from '@/layouts/BasicLayout/navConfig';
import React from 'react';
import Nav from '../Nav';

import style from './index.module.scss';

function Side({ navList, pathname }: { navList: INavItem[]; pathname: string }) {
  return (
    <div className={`${style.Side} ${style.SideFold}`}>
      <div className={style.SideContainer} style={{ display: 'block' }}>
        <Nav navList={navList} pathname={pathname} isFold />
      </div>
    </div>
  );
}

export default Side;
