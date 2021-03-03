import React, { PropsWithChildren, useEffect, useState } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { getNavInfo, INavItem, NavList } from '../../navConfig';

const SubNav = ({
  show,
  list,
  parentPath,
  onMouseLeave,
}: {
  list: INavItem[];
  show: boolean;
  parentPath: string;
  onMouseLeave: () => void;
}) => (
  <div className={style.SubNav} style={{ display: show ? 'block' : 'none' }} onMouseLeave={onMouseLeave}>
    <ul>
      {list.map((item) => (
        <li
          className={style.SubNavItem}
          key={item.name}
          onClick={() => {
            appHistory.push(`${parentPath}${item.path}`);
          }}
        >
          <i className={style.SubNavItemIcon} />
          <p>
            <b className={style.SubNavItemName}>{item.name}</b>
            <span className={style.SubNavItemDesc}>{item.desc}</span>
          </p>
        </li>
      ))}
    </ul>
  </div>
);

export default ({
  pathname,
}: PropsWithChildren<{
  pathname: string;
}>) => {
  const [hoverIdx, setHoverIdx] = useState(-1);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    setActiveIdx(getNavInfo(pathname).parentIdx);
  }, [pathname]);

  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} />
        <nav className={style.Nav}>
          {NavList.map((item, itemIdx) => (
            <div key={item.name} className={style.NavItemWrapper}>
              <a
                className={`${style.NavItem} ${activeIdx === itemIdx ? style.NavItemActive : ''}`}
                onMouseEnter={() => {
                  setHoverIdx(itemIdx);
                }}
              >
                <span className={style.NavItemName}>{item.name}</span>
                <i />
              </a>
              {item.child && (
                <SubNav
                  parentPath={item.path}
                  list={item.child}
                  show={hoverIdx === itemIdx}
                  onMouseLeave={() => {
                    setHoverIdx(-1);
                  }}
                />
              )}
            </div>
          ))}
        </nav>
        <div className={style.UserInfo} />
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
