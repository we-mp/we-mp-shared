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
      // {
      //   name: '群发推送',
      //   path: '/mass',
      //   desc: '公众号默认推送方式',
      // },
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
