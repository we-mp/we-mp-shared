import React, { useMemo } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { Icon } from '@cool/cool-ui';
import { INavItem, NavList } from '../../navConfig';
import queryString from 'querystring';
import OfficialAccountHelperLayout from '@/subtree/shared/src/layouts/OfficialAccountHelperLayout';
import { usePersistFn } from 'ahooks';
import UserStore from '@/subtree/shared/src/store/User';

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
        <span className={style.SubNavItemDesc}>{item.desc}</span>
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
              {item.child.map((subItem) => (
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

function Nav({ activeIdx }: { activeIdx: number }) {
  const userState = UserStore.useState();

  const handleNavigateTo = usePersistFn((item: INavItem) => {
    let path = `${item.path}`;
    if (NavList[activeIdx].layout === OfficialAccountHelperLayout && item.layout === OfficialAccountHelperLayout) {
      const { id } = queryString.parse(location.search.replace('?', ''));
      if (!id) return;
      path = `${item.path}?id=${id}`;
    }

    if (location.pathname.indexOf(item.path) === 0) return;
    appHistory.push(path);
  });

  const subscribePushNavItemVisible = useMemo(
    () => userState.userInfo.experienceFunctions.indexOf('subscribePush1') > -1,
    [userState.userInfo.experienceFunctions],
  );

  const ExperienceNavList = useMemo(
    () =>
      NavList.map((item) => {
        if (item.name !== '消息推送') return item;
        return {
          ...item,
          child: subscribePushNavItemVisible
            ? item.child
            : item.child?.filter((itemItem) => itemItem.name !== '订阅推送'),
        };
      }),
    [subscribePushNavItemVisible],
  );

  return (
    <nav className={style.Nav}>
      {ExperienceNavList.map((item, itemIdx) => (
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
