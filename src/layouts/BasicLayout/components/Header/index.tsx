import React, { useEffect, useState } from 'react';
import { appHistory, registerAppEnter } from '@ice/stark-app';

import style from './index.module.scss';
import { history } from 'ice';

interface INavItem {
  name: string;
  path: string;
  desc: string;
  child?: INavItem[];
}

const Nav: INavItem[] = [
  {
    name: '消息推送',
    path: '/push',
    desc: '',
    child: [
      {
        name: '智能推送',
        path: '/push#/plan',
        desc: '不限次数，多种智能推送方案',
      },
      {
        name: '群发推送',
        path: '/push#/plan',
        desc: '公众号默认推送方式',
      },
    ],
  },
];

const SubNav = ({ show, list, onMouseLeave }: { list: INavItem[]; show: boolean; onMouseLeave: () => void }) => (
  <div className={style.SubNav} style={{ display: show ? 'block' : 'none' }} onMouseLeave={onMouseLeave}>
    <ul>
      {list.map((item) => (
        <li
          className={style.SubNavItem}
          key={item.name}
          onClick={() => {
            appHistory.push(item.path);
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

function getActiveIdx(pathname: string) {
  return Nav.findIndex((item) => item.path === pathname);
}

export default () => {
  const [hoverIdx, setHoverIdx] = useState(-1);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    setActiveIdx(getActiveIdx(history.location.pathname));

    const unListen = history.listen(() => {
      setActiveIdx(getActiveIdx(history.location.pathname));
    });

    return () => {
      unListen();
    };
  }, []);

  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} />
        <nav className={style.Nav}>
          {Nav.map((item, itemIdx) => (
            <div key={item.name}>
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
