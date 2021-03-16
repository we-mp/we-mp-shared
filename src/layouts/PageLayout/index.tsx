import React, { PropsWithChildren } from 'react';

import style from './index.module.scss';

import Side from './comps/Side';
import { INavItem } from '../BasicLayout/navConfig';

export default ({ navList, pathname, children }: PropsWithChildren<{ navList: INavItem[]; pathname: string }>) => {
  return (
    <div className={style.LayoutBasic}>
      <Side navList={navList} pathname={pathname} />
      <div className={style.Container}>{children}</div>
    </div>
  );
};
