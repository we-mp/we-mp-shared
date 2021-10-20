import React from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { Icon } from '@cool/cool-ui';
import { findNavIdx, INavItem } from '../../navConfig';
import { usePersistFn } from 'ahooks';

const SubNavItem = ({ item, onNavigateTo }: { item: INavItem; onNavigateTo: (item: INavItem) => void }) => {
  return (
    <li
      className={style.SubNavItem}
      key={item.name}
      onClick={() => {
        onNavigateTo(item);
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
        <span className={style.SubNavItemDesc}>{item.desc}</span>
      </p>
    </li>
  );
};

const SubNav = ({ list, onNavigateTo }: { list: INavItem[]; onNavigateTo: (item: INavItem) => void }) => (
  <div className={style.SubNav}>
    <ul>
      {list.map((item, itemIdx) => {
        return item.child ? (
          <li className={`${itemIdx === list.length - 1 ? '' : 'mb2n'}`} key={item.name}>
            <b className={style.SubNavSubTitle}>{item.name}</b>
            <ul>
              {item.child
                .filter((subItem) => !subItem.hide)
                .map((subItem) => (
                  <SubNavItem item={subItem} key={subItem.name} onNavigateTo={onNavigateTo} />
                ))}
            </ul>
          </li>
        ) : (
          <SubNavItem item={item} key={item.name} onNavigateTo={onNavigateTo} />
        );
      })}
    </ul>
  </div>
);

function Nav({ navList, activeIdx }: { navList: INavItem[]; activeIdx: number }) {
  const handleNavigateTo = usePersistFn((item: INavItem) => {
    let path = `${item.path}`;

    // 从非nav跳转到nav 直接跳
    if (activeIdx === -1) {
      appHistory.push(path);
      return;
    }

    // 公众号设置 与 粉丝运营之间 跳转保留公众号id
    const goNavIdx = findNavIdx(item.path, navList);
    if (
      (navList[activeIdx].key === 'officialSetting' &&
        (navList[goNavIdx].key === 'fansCenter' || navList[goNavIdx].key === 'officialSetting')) ||
      (navList[activeIdx].key === 'fansCenter' &&
        (navList[goNavIdx].key === 'officialSetting' || navList[goNavIdx].key === 'fansCenter'))
    ) {
      // eslint-disable-next-line @iceworks/best-practices/recommend-polyfill
      const id = new URLSearchParams(location.search.replace('?', '')).get('id');
      if (!id) return;
      path = `${item.path}?id=${id}`;
    }

    // 跳转的是自己 拦截
    if (location.pathname.indexOf(item.path) === 0) return;
    appHistory.push(path);
  });

  return (
    <nav className={style.Nav}>
      {navList.map((item, itemIdx) => (
        <div key={item.name} className={style.NavItemWrapper}>
          <a
            className={`${style.NavItem} ${activeIdx === itemIdx ? style.NavItemActive : ''}`}
            onClick={() => handleNavigateTo(item)}
          >
            <Icon type={item.icon} size={12} className={style.NavItemIcon} />
            <span className={style.NavItemName}>{item.name}</span>
            <i />
          </a>
          {item.child && (
            <SubNav
              list={item.child}
              onNavigateTo={(tapItem) => handleNavigateTo({ ...tapItem, layout: item.layout })}
            />
          )}
        </div>
      ))}
    </nav>
  );
}

export default Nav;
