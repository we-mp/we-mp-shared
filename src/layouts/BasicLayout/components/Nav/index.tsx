import React, { useEffect, useState } from 'react';
import { appHistory } from '@ice/stark-app';

import style from './index.module.scss';
import { Icon } from '@cool/cool-ui';
import { getNavInfo, INavItem } from '../../navConfig';

const NavList: INavItem[] = [
  {
    name: '公众号助手',
    path: '/reply/keyword',
    desc: '',
    child: [
      {
        name: '自动回复',
        path: '/reply/keyword',
        desc: '',
        child: [
          {
            name: '关键词回复',
            path: '/reply/keyword',
            desc: '关键词回复设置',
            icon: 'keyword',
          },
          {
            name: '关注回复',
            path: '/reply/subscribe',
            desc: '关注回复设置',
            icon: 'follow',
          },
        ],
      },
      {
        name: '自定义菜单',
        path: '/menu/setting',
        desc: '',
        child: [
          {
            name: '配置自定义菜单',
            path: '/menu/setting',
            desc: '支持丰富的触发效果',
            icon: 'menu',
          },
        ],
      },
    ],
  },
  {
    name: '消息推送',
    path: '/message_push/push',
    desc: '',
    child: [
      {
        name: '智能推送',
        path: '/message_push/push',
        desc: '不限次数及推送内容',
        icon: 'ai',
      },
    ],
  },
  {
    name: '公众号管理',
    desc: '',
    path: '',
    child: [
      {
        name: '公众号列表',
        path: '',
        desc: '',
      },
    ],
  },
];

const SubNavItem = ({ item }: { item: INavItem }) => {
  return (
    <li
      className={style.SubNavItem}
      key={item.name}
      onClick={() => {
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

const SubNav = ({
  show,
  list,
  onMouseLeave,
}: {
  list: INavItem[];
  show: boolean;
  parentPath: string;
  onMouseLeave: () => void;
  onClick: (item: INavItem) => void;
}) => (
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

function findNavIdx(pathname: string, list: INavItem[]) {
  let parentIdx = -1;
  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];

    if (pathname.indexOf(item.path) === 0) {
      parentIdx = i;
      break;
    } else if (item.child) {
      if (findNavIdx(pathname, item.child) !== -1) {
        parentIdx = i;
        break;
      }
    }
  }

  return parentIdx;
}

function Nav({ pathname }: { pathname: string }) {
  const [hoverIdx, setHoverIdx] = useState(-1);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    console.log(pathname);
    // // setActiveIdx(getNavInfo(pathname).parentIdx);
    // let parentIdx = -1;
    // for (let i = 0; i < NavList.length; i += 1) {
    //   const item = NavList[i];
    //   if (item.path === pathname) {
    //     parentIdx = i;
    //     break;
    //   }
    // }
    const parentIdx = findNavIdx(pathname, NavList);

    setActiveIdx(parentIdx);

    console.log(parentIdx);
  }, [pathname]);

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
