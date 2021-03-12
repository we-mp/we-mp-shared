import { INavItem, getNavInfo } from '@/layouts/BasicLayout/navConfig';
import { appHistory } from '@ice/stark';
import React, { useEffect, useState } from 'react';
import { Icon } from '@cool/cool-ui';

import style from '../Side/index.module.scss';

function Nav({ pathname, isFold }: { pathname: string; isFold: boolean }) {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [parentNavList, setParentNavList] = useState<INavItem>({
    name: '',
    path: '',
    desc: '',
    child: [],
  });

  useEffect(() => {
    const info = getNavInfo(pathname);

    if (info.parentItem) {
      setParentNavList(info.parentItem);
      setActiveIdx(info.itemIdx ?? -1);
    }
  }, [pathname]);

  return (
    <nav className={`${style.Nav} ${style.NavFold}`}>
      {parentNavList.child?.map((item, itemIdx) => (
        <div key={item.name}>
          <div
            className={`${style.NavItem} ${itemIdx === activeIdx ? style.NavItemActive : ''}`}
            onClick={() => {
              appHistory.push(`${parentNavList.path}${item.path}`);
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
