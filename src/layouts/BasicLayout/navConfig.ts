import { ComponentType, useMemo } from 'react';

import PageLayout from '../PageLayout';
import OfficialAccountHelperLayout from '@/subtree/shared/src/layouts/OfficialAccountHelperLayout';
import UserStore from '@/subtree/shared/src/store/User';

export interface INavItem {
  name: string;
  path: string;
  desc: string;
  layout?: ComponentType<any>;
  nav?: {
    visible?: boolean;
  };
  icon?: string;
  child?: INavItem[];
}

const NavList: INavItem[] = [
  {
    name: '数据中心',
    path: '/data/overview',
    desc: '',
    icon: 'data-overview',
    layout: PageLayout,
    child: [
      {
        name: '数据总览',
        path: '/data/overview',
        desc: '查看公众号粉丝数据',
        icon: 'data-overview',
      },
    ],
  },
  {
    name: '公众号设置',
    path: '/reply/keyword',
    desc: '',
    icon: 'menu',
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
          // {
          //   name: '默认回复',
          //   path: '/reply/default',
          //   desc: '默认回复设置',
          //   icon: 'follow',
          // },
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
    name: '粉丝运营',
    path: '/fans/list',
    desc: '',
    icon: 'fan',
    layout: OfficialAccountHelperLayout,
    child: [
      {
        name: '粉丝管理',
        path: '/tags/list',
        desc: '',
        child: [
          {
            name: '粉丝列表',
            path: '/fans/list',
            desc: '查找粉丝和打标签',
            icon: 'fan',
          },
          {
            name: '标签管理',
            path: '/tags/list',
            desc: '管理粉丝标签',
            icon: 'tag',
          },
        ],
      },
      {
        name: '粉丝营销',
        path: '/qrcode/channel',
        desc: '',
        child: [
          {
            name: '渠道二维码',
            path: '/qrcode/channel',
            desc: '管理渠道二维码',
            icon: 'qrcode',
          },
        ],
      },
      {
        name: '粉丝维系',
        path: '/qrcode/channel',
        desc: '',
        child: [
          {
            name: '粉丝消息',
            path: '/fans/message',
            desc: '与粉丝进行互动',
            icon: 'message',
          },
        ],
      },
    ],
  },
  {
    name: '消息推送',
    path: '/message_push/push',
    desc: '',
    icon: 'push',
    layout: PageLayout,
    child: [
      {
        name: '智能推送',
        path: '/message_push/push',
        desc: '不限次数及推送内容',
        icon: 'ai',
      },
      {
        name: '群发推送',
        path: '/message_push/mass',
        desc: '微信默认推送方式',
        icon: 'push',
      },
      {
        name: '订阅推送',
        path: '/message_push/subscribe',
        desc: '微信默认推送方式',
        icon: 'push',
      },
    ],
  },
  {
    name: '应用中心',
    desc: '',
    path: '/application/list',
    icon: 'app',
    layout: PageLayout,
    child: [
      {
        name: '应用市场',
        path: '/application/list',
        desc: '满足多样运营活动需求',
        icon: 'app',
      },
    ],
  },
  {
    name: '系统管理',
    desc: '',
    icon: 'material',
    path: '/official_account/list',
    layout: PageLayout,
    child: [
      {
        name: '公众号管理',
        path: '/official_account/list',
        desc: '支持分组和自动同步',
        icon: 'wechat',
      },
    ],
  },
];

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

function useNavFilter() {
  const userState = UserStore.useState();

  const navList = useMemo(
    () =>
      NavList.map((item) => {
        if (item.name !== '消息推送') return item;
        return {
          ...item,
          child:
            userState.userInfo.experienceFunctions.indexOf('subscribePush') > -1
              ? item.child
              : item.child?.filter((itemItem) => itemItem.name !== '订阅推送'),
        };
      }),
    [userState.userInfo.experienceFunctions],
  );

  return { navList };
}

export { NavList, useNavFilter, findNavIdx };
