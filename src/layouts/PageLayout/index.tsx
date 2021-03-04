import React, { PropsWithChildren, useEffect, useState } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { getNavInfo, INavItem } from '../BasicLayout/navConfig';

export default ({ children, pathname }: PropsWithChildren<{ pathname: string }>) => {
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

  // useEffect(() => {
  //   setActiveIdx(getActiveIdx(history.location.pathname));

  //   const unListen = history.listen(() => {
  //     setActiveIdx(getActiveIdx(history.location.pathname));
  //   });

  //   return () => {
  //     unListen();
  //   };
  // }, []);

  return (
    <div className={style.LayoutBasic}>
      <div className={style.Side} style={{ display: parentNavList.child ? 'block' : 'none' }}>
        <nav className={style.Nav}>
          {parentNavList.child?.map((item, itemIdx) => (
            <a
              key={item.name}
              className={`${style.NavItem} ${itemIdx === activeIdx ? style.NavItemActive : ''}`}
              onClick={() => {
                appHistory.push(`${parentNavList.path}${item.path}`);
              }}
            >
              <i className={style.NavItemIcon} />
              <span className={style.NavItemName}>{item.name}</span>
            </a>
          ))}
        </nav>
      </div>
      <div className={style.Container}>{children}</div>
    </div>
  );
};
