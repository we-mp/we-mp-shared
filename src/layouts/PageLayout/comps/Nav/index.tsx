import { INavItem, getNavInfo, findNavIdx } from '@/layouts/BasicLayout/navConfig';
import { appHistory } from '@ice/stark';
import React, { useEffect, useState } from 'react';
import { Icon } from '@cool/cool-ui';

import style from '../Side/index.module.scss';

function Nav({ pathname, isFold, navList }: { navList: INavItem[]; isFold: boolean; pathname: string }) {
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    setActiveIdx(findNavIdx(pathname, navList));
  }, [pathname, navList]);

  return (
    <nav className={`${style.Nav} ${style.NavFold}`}>
      {navList.map((item, itemIdx) => (
        <div key={item.name}>
          <div
            className={`${style.NavItem} ${itemIdx === activeIdx ? style.NavItemActive : ''}`}
            onClick={() => {
              appHistory.push(item.path);
            }}
          >
            <i className={style.NavItemIcon}>
              <Icon type={item.icon} size={22} className={style.NavItemIconContent} />
            </i>
            <span className={style.NavItemName}>{item.name}</span>
          </div>
          {/* <span className={style.NavItemBottomName}>{item.shortName}</span> */}
        </div>
      ))}
    </nav>
  );
}

export default Nav;
