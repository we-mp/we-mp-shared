export interface INavItem {
  name: string;
  path: string;
  desc: string;
  shortName?: string;
  nav?: {
    visible?: boolean;
  };
  icon?: string;
  child?: INavItem[];
}

const NavList: INavItem[] = [
  {
    name: '自动回复',
    path: '/reply',
    desc: '',
    nav: {
      visible: true,
    },
    child: [
      {
        name: '关键词回复',
        shortName: '关键词',
        path: '/keyword',
        desc: '关键词回复设置',
        icon: 'keyword',
      },
      {
        name: '关注回复',
        shortName: '关注',
        path: '/subscribe',
        desc: '关注回复设置',
        icon: 'follow',
      },
    ],
  },
  {
    name: '自定义菜单',
    path: '/menu',
    desc: '',
    child: [
      // {
      //   name: '群发推送',
      //   path: '/mass',
      //   desc: '公众号默认推送方式',
      // },
      {
        name: '配置自定义菜单',
        shortName: '配置',
        path: '/setting',
        desc: '支持丰富的触发效果',
        icon: 'menu',
      },
    ],
  },
  {
    name: '消息推送',
    path: '/message_push',
    desc: '',
    nav: {
      visible: true,
    },
    child: [
      // {
      //   name: '群发推送',
      //   path: '/mass',
      //   desc: '公众号默认推送方式',
      // },
      {
        name: '智能推送',
        shortName: '智能',
        path: '/push',
        desc: '不限次数及推送内容',
        icon: 'ai',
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
