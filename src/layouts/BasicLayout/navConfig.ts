import { ComponentType } from 'react';
import OfficialAccountHelperLayout from '../OfficialAccountHelperLayout';
import PageLayout from '../PageLayout';

export interface INavItem {
  name: string;
  path: string;
  desc: string;
  layout?: ComponentType;
  nav?: {
    visible?: boolean;
  };
  icon?: string;
  child?: INavItem[];
}

// const NavList: INavItem[] = [
//   {
//     name: '自动回复',
//     path: '/reply',
//     desc: '',
//     nav: {
//       visible: true,
//     },
//     child: [
//       {
//         name: '关键词回复',
//         shortName: '关键词',
//         path: '/keyword',
//         desc: '关键词回复设置',
//         icon: 'keyword',
//       },
//       {
//         name: '关注回复',
//         shortName: '关注',
//         path: '/subscribe',
//         desc: '关注回复设置',
//         icon: 'follow',
//       },
//     ],
//   },
//   {
//     name: '自定义菜单',
//     path: '/menu',
//     desc: '',
//     child: [
//       // {
//       //   name: '群发推送',
//       //   path: '/mass',
//       //   desc: '公众号默认推送方式',
//       // },
//       {
//         name: '配置自定义菜单',
//         shortName: '配置',
//         path: '/setting',
//         desc: '支持丰富的触发效果',
//         icon: 'menu',
//       },
//     ],
//   },
//   {
//     name: '消息推送',
//     path: '/message_push',
//     desc: '',
//     nav: {
//       visible: true,
//     },
//     child: [
//       // {
//       //   name: '群发推送',
//       //   path: '/mass',
//       //   desc: '公众号默认推送方式',
//       // },
//       {
//         name: '智能推送',
//         shortName: '智能',
//         path: '/push',
//         desc: '不限次数及推送内容',
//         icon: 'ai',
//       },
//     ],
//   },
// ];

const NavList: INavItem[] = [
  {
    name: '公众号助手',
    path: '/reply/keyword',
    desc: '',
    layout: OfficialAccountHelperLayout,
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
    layout: PageLayout,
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
    path: '/official_account/list',
    layout: PageLayout,
    child: [
      {
        name: '公众号列表',
        path: '/official_account/list',
        desc: '支持分组和自动同步',
        icon: 'wechat',
      },
    ],
  },
];

// function getNavInfo(pathname: string) {
//   const pathnameSplit = pathname.split('/');
//   const parentPath = `/${pathnameSplit[1]}`;
//   const lastPath = `/${pathnameSplit.slice(2).join('/')}`;
//   const parentIdx = NavList.findIndex((item) => item.path === parentPath);
//   const parentItem = NavList.find((item) => item.path === parentPath);

//   return {
//     parentIdx,
//     parentItem,
//     item: parentItem?.child?.find((item) => lastPath.indexOf(item.path) > -1),
//     itemIdx: parentItem?.child?.findIndex((item) => lastPath.indexOf(item.path) > -1),
//   };
// }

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

export { NavList, findNavIdx };
