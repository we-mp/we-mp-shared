import React, { useEffect, useState } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { Icon } from '@cool/cool-ui';
import { INavItem, NavList } from '../../navConfig';

const SubNavItem = ({ item }: { item: INavItem }) => {
  return (
    <li
      className={style.SubNavItem}
      key={item.name}
      onClick={() => {
        if (location.pathname.indexOf(item.path) === 0) return;
        appHistory.push(`${item.path}`);
      }}
    >
      <i className={style.SubNavItemIcon}>
        <Icon
          type={item.icon}
          size={24}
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
  );
};

const SubNav = ({ show, list, onMouseLeave }: { list: INavItem[]; show: boolean; onMouseLeave: () => void }) => (
  <div className={style.SubNav} style={{ display: show ? 'block' : 'none' }} onMouseLeave={onMouseLeave}>
    <ul>
      {list.map((item, itemIdx) => {
        return item.child ? (
          <li className={`${itemIdx === list.length - 1 ? '' : 'mb2n'}`} key={item.name}>
            <b className={style.SubNavSubTitle}>{item.name}</b>
            <ul>
              {item.child.map((subItem) => (
                <SubNavItem item={subItem} key={subItem.name} />
              ))}
            </ul>
          </li>
        ) : (
          <SubNavItem item={item} key={item.name} />
        );
      })}
    </ul>
  </div>
);

function Nav({ activeIdx }: { activeIdx: number }) {
  const [hoverIdx, setHoverIdx] = useState(-1);

  return (
    <nav className={style.Nav}>
      {NavList.map((item, itemIdx) => (
        <div key={item.name} className={style.NavItemWrapper}>
          <a
            className={`${style.NavItem} ${activeIdx === itemIdx ? style.NavItemActive : ''}`}
            onMouseEnter={() => {
              setHoverIdx(itemIdx);
            }}
            onClick={() => {
              if (location.pathname.indexOf(item.path) === 0) return;
              setHoverIdx(-1);
              appHistory.push(`${item.path}`);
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
  );
}

export default Nav;
