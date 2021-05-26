import React from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { Icon } from '@cool/cool-ui';
import { INavItem, NavList } from '../../navConfig';
import queryString from 'querystring';

const SubNavItem = ({ item }: { item: INavItem }) => {
  return (
    <li
      className={style.SubNavItem}
      key={item.name}
      onClick={() => {
        const { id } = queryString.parse(location.search.replace('?', ''));
        if (location.pathname.indexOf(item.path) === 0) return;
        appHistory.push(`${item.path}?id=${id}`);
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
      <p style={{ margin: '0' }}>
        <b className={style.SubNavItemName}>{item.name}</b>
        <span className={style.SubNavItemDesc}>{item.desc}</span>
      </p>
    </li>
  );
};

const SubNav = ({ list }: { list: INavItem[] }) => (
  <div className={style.SubNav}>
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
  return (
    <nav className={style.Nav}>
      {NavList.map((item, itemIdx) => (
        <div key={item.name} className={style.NavItemWrapper}>
          <a
            className={`${style.NavItem} ${activeIdx === itemIdx ? style.NavItemActive : ''}`}
            onClick={() => {
              const { id } = queryString.parse(location.search.replace('?', ''));
              if (location.pathname.indexOf(item.path) === 0) return;
              appHistory.push(`${item.path}?id=${id}`);
            }}
          >
            <Icon type={item.icon} size={12} className={style.NavItemIcon} />
            <span className={style.NavItemName}>{item.name}</span>
            <i />
          </a>
          {item.child && <SubNav list={item.child} />}
        </div>
      ))}
    </nav>
  );
}

export default Nav;
