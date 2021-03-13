import React, { PropsWithChildren, useEffect, useState } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { getNavInfo, INavItem, NavList } from '../../navConfig';
import { Icon } from '@alifd/next';

const SubNav = ({
  show,
  list,
  parentPath,
  onMouseLeave,
  onClick,
}: {
  list: INavItem[];
  show: boolean;
  parentPath: string;
  onMouseLeave: () => void;
  onClick: (item: INavItem) => void;
}) => (
  <div className={style.SubNav} style={{ display: show ? 'block' : 'none' }} onMouseLeave={onMouseLeave}>
    <ul>
      {list.map((item) => (
        <li
          className={style.SubNavItem}
          key={item.name}
          onClick={() => {
            onClick(item);
          }}
        >
          <i className={style.SubNavItemIcon}>
            <Icon
              type={item.icon}
              size={32}
              style={{
                transform: 'translate3d(0,-5px,0)',
              }}
            />
          </i>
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
        <img className={style.Logo} src="https://cdn.qqchat.airdropx.top/we-mp/images/logo.svg" />
        <nav className={style.Nav}>
          {NavList.map((item, itemIdx) => (
            <div key={item.name} className={style.NavItemWrapper}>
              <a
                className={`${style.NavItem} ${activeIdx === itemIdx ? style.NavItemActive : ''}`}
                onMouseEnter={() => {
                  setHoverIdx(itemIdx);
                }}
                onClick={() => {
                  setHoverIdx(-1);

                  if (item.child) {
                    appHistory.push(`${item.path}${item.child[0].path}`);
                    return;
                  }

                  appHistory.push(`${item.path}`);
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
                  onClick={(childItem) => {
                    appHistory.push(`${item.path}${childItem.path}`);
                    setHoverIdx(-1);
                  }}
                />
              )}
            </div>
          ))}
        </nav>
        <div className={style.UserInfo}>
          <img className={style.Avatar} src="https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg" />
        </div>
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
