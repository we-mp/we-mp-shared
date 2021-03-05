// const headerMenuConfig = [];

// const asideMenuConfig = [
//   {
//     name: 'Home',
//     path: '/',
//     icon: 'chart-pie',
//   },
//   {
//     name: 'About',
//     path: '/about',
//     icon: 'chart-pie',
//   },
//   {
//     name: 'Login',
//     path: '/login',
//     icon: 'account',
//   },
//   {
//     name: 'Angular',
//     icon: 'set',
//     children: [
//       {
//         path: '/angular',
//         name: 'router contact',
//       },
//       {
//         path: '/angular/detail',
//         name: 'router detail',
//       },
//     ],
//   },
//   {
//     name: '商家平台',
//     icon: 'atm',
//     children: [
//       {
//         path: '/seller',
//         name: '商家首页',
//       },
//       {
//         path: '/seller/list',
//         name: '商家列表',
//       },
//       {
//         path: '/seller/detail',
//         name: '商家详情',
//       },
//       {
//         path: '/seller/404',
//         name: '商家 404',
//       },
//     ],
//   },
//   {
//     name: '小二平台',
//     icon: 'account',
//     children: [
//       {
//         path: '/waiter',
//         name: '小二首页',
//       },
//       {
//         path: '/waiter/list',
//         name: '小二列表',
//       },
//       {
//         path: '/waiter/detail',
//         name: '小二详情',
//       },
//       {
//         path: '/waiter/404',
//         name: '小二 404',
//       },
//     ],
//   },
// ];

// export { headerMenuConfig, asideMenuConfig };

export interface INavItem {
  name: string;
  path: string;
  desc: string;
  child?: INavItem[];
}

const NavList: INavItem[] = [
  {
    name: '自动回复',
    path: '/reply',
    desc: '',
    child: [
      {
        name: '关键词回复',
        path: '/keyword',
        desc: '关键词回复设置',
      },
      {
        name: '关注回复',
        path: '/subscribe',
        desc: '关注回复设置',
      },
    ],
  },
  {
    name: '自定义菜单',
    path: '/menu',
    desc: '',
  },
  {
    name: '消息推送',
    path: '/message_push',
    desc: '',
    child: [
      {
        name: '群发推送',
        path: '/mass',
        desc: '公众号默认推送方式',
      },
      {
        name: '智能推送',
        path: '/push',
        desc: '不限次数及推送内容',
      },
    ],
  },
];

function getNavInfo(pathname: string) {
  const pathnameSplit = pathname.split('/');
  const parentPath = `/${pathnameSplit[1]}`;
  const lastPath = `/${pathnameSplit.slice(2).join('/')}`;
  const parentIdx = NavList.findIndex((item) => item.path === parentPath);
  const parentItem = NavList.find((item) => item.path === parentPath);

  return {
    parentIdx,
    parentItem,
    item: parentItem?.child?.find((item) => lastPath.indexOf(item.path) > -1),
    itemIdx: parentItem?.child?.findIndex((item) => lastPath.indexOf(item.path) > -1),
  };
}

export { NavList, getNavInfo };
