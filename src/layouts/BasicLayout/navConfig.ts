import { ComponentType, useState } from 'react';

import PageLayout from '../PageLayout';
import OfficialAccountHelperLayout from '@/subtree/shared/src/layouts/OfficialAccountHelperLayout';
import { usePersistFn } from 'cool-hooks';
import { IRolePermissionItem } from '@/subtree/shared/src/models/Member';

export interface INavItem {
  name: string;
  path: string;
  desc: string;
  key: string;
  layout?: ComponentType<any>;
  nav?: {
    visible?: boolean;
  };
  icon?: string;
  child?: INavItem[];
}

const NavList: INavItem[] = [
  {
    key: 'dataCenter',
    name: '数据中心',
    path: '/data/overview',
    desc: '',
    icon: 'data-overview',
    layout: PageLayout,
    child: [
      {
        key: 'dataCenter/dataOverview',
        name: '数据总览',
        path: '/data/overview',
        desc: '查看数据总览',
        icon: 'data-overview',
      },
      {
        key: 'union/order',
        name: '订单明细',
        path: '/union/order',
        desc: '查看订单明细',
        icon: 'data-overview',
      },
    ],
  },
  {
    key: 'distributionChannel',
    name: '分销管理',
    desc: '',
    icon: 'material',
    path: '/distribution/channel/overview',
    layout: PageLayout,
    child: [
      {
        key: 'distributionChannel/overview',
        name: '数据概览',
        path: '/distribution/channel/overview',
        desc: '分销数据概览',
        icon: 'data-overview',
      },
      {
        key: 'distributionChannel/detail',
        name: '分销详情',
        path: '/distribution/channel/detail',
        desc: '收入及订单详细',
        icon: 'data-overview',
      },
      {
        key: 'distributionChannel/manager',
        name: '账号管理',
        path: '/distribution/channel/manager',
        desc: '分销账号概览',
        icon: 'data-overview',
      },
    ],
  },
  {
    key: 'officialSetting',
    name: '公众号设置',
    path: '/reply/keyword',
    desc: '',
    icon: 'menu',
    layout: OfficialAccountHelperLayout,
    child: [
      {
        key: 'officialSetting/messageReply',
        name: '自动回复',
        path: '/reply/keyword',
        desc: '',
        child: [
          {
            key: 'officialSetting/messageReply/keywordReply',
            name: '关键词回复',
            path: '/reply/keyword',
            desc: '关键词回复设置',
            icon: 'keyword',
          },
          {
            key: 'officialSetting/messageReply/subscribeReply',
            name: '关注回复',
            path: '/reply/subscribe',
            desc: '关注回复设置',
            icon: 'follow',
          },
          {
            key: 'officialSetting/messageReply/defaultReply',
            name: '默认回复',
            path: '/reply/default',
            desc: '默认回复设置',
            icon: 'default-message',
          },
        ],
      },
      {
        key: 'officialSetting/customMenu',
        name: '自定义菜单',
        path: '/menu/setting',
        desc: '',
        child: [
          {
            key: 'officialSetting/customMenu/customMenuSetting',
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
    key: 'fansCenter',
    name: '粉丝运营',
    path: '/fans/list',
    desc: '',
    icon: 'fan',
    layout: OfficialAccountHelperLayout,
    child: [
      {
        key: 'fansCenter/fansSetting',
        name: '粉丝管理',
        path: '/tags/list',
        desc: '',
        child: [
          {
            key: 'fansCenter/fansSetting/fansList',
            name: '粉丝列表',
            path: '/fans/list',
            desc: '查找粉丝和打标签',
            icon: 'fan',
          },
          {
            key: 'fansCenter/fansSetting/tagList',
            name: '标签管理',
            path: '/tags/list',
            desc: '管理粉丝标签',
            icon: 'tag',
          },
        ],
      },
      {
        key: 'fansCenter/fansActivity',
        name: '粉丝营销',
        path: '/qrcode/channel',
        desc: '',
        child: [
          {
            key: 'fansCenter/fansActivity/channelQRCode',
            name: '渠道二维码',
            path: '/qrcode/channel',
            desc: '管理渠道二维码',
            icon: 'qrcode',
          },
        ],
      },
      {
        key: 'fansCenter/fansRelation',
        name: '粉丝维系',
        path: '/qrcode/channel',
        desc: '',
        child: [
          {
            key: 'fansCenter/fansRelation/fansMessage',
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
    key: 'messagePush',
    name: '消息推送',
    path: '/message_push/push',
    desc: '',
    icon: 'push',
    layout: PageLayout,
    child: [
      {
        key: 'messagePush/push',
        name: '智能推送',
        path: '/message_push/push',
        desc: '不限次数及推送内容',
        icon: 'ai',
      },
      {
        key: 'messagePush/massPush',
        name: '群发推送',
        path: '/message_push/mass',
        desc: '公众号默认推送方式',
        icon: 'push',
      },
      {
        key: 'messagePush/subscribePush',
        name: '订阅推送',
        path: '/message_push/subscribe',
        desc: '服务号订阅通知推送',
        icon: 'push',
      },
      {
        key: 'messagePush/templatePush',
        name: '模板推送',
        path: '/message_push/template',
        desc: '不限次数，主动推送',
        icon: 'push',
      },
      {
        key: 'messagePush/dialogPush',
        name: '对话能力推送',
        path: '/message_push/dialog',
        desc: '纯文本版群发推送',
        icon: 'push',
      },
    ],
  },
  {
    key: 'applicationCenter',
    name: '应用中心',
    desc: '',
    path: '/application/list',
    icon: 'app',
    layout: PageLayout,
    child: [
      {
        key: 'applicationCenter/applicationList',
        name: '应用市场',
        path: '/application/list',
        desc: '满足多样运营活动需求',
        icon: 'app',
      },
    ],
  },
  {
    key: 'systemSetting',
    name: '系统管理',
    desc: '',
    icon: 'material',
    path: '/official_account/list',
    layout: PageLayout,
    child: [
      {
        key: 'systemSetting/platform',
        name: '平台管理',
        path: '/official_account/list',
        desc: '',
        icon: 'wechat',
        child: [
          {
            key: 'systemSetting/officialManage',
            name: '公众号管理',
            path: '/official_account/list',
            desc: '支持分组和自动同步',
            icon: 'wechat',
          },
          {
            key: 'auth/account',
            name: '账户授权管理',
            path: '/auth/auth/account',
            desc: '管理和授权第三方平台账号',
            icon: 'wechat',
          },
        ],
      },
      {
        key: 'systemSetting/team',
        name: '团队管理',
        path: '/child_account/list',
        desc: '',
        icon: 'wechat',
        child: [
          {
            key: 'systemSetting/memberManage',
            name: '成员管理',
            path: '/child_account/list',
            desc: '管理团队成员',
            icon: 'wechat',
          },
        ],
      },
      {
        key: 'systemSetting/union',
        name: '分销管理',
        path: '/union/ad/manage',
        desc: '',
        icon: 'wechat',
        child: [
          {
            key: 'union/ad/manage',
            name: '渠道管理',
            path: '/union/ad/manage',
            desc: '管理平台渠道推广位',
            icon: 'wechat',
          },
        ],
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

const filterExperienceNavList = (rawNavList: INavItem[], experienceFunctions: string[]) => {
  const newNavList = rawNavList.map((item) => {
    if (item.name !== '消息推送') return item;
    return {
      ...item,
      child:
        experienceFunctions.indexOf('subscribePush') > -1
          ? item.child
          : item.child?.filter((itemItem) => itemItem.name !== '订阅推送'),
    };
  });

  return newNavList;
};

const filterPermissionNavList = (list: IRolePermissionItem[]) => {
  // 生成配置模块的开放情况对象{ dataCenter: true}
  const permissionObj = {};
  list.forEach((item) => {
    permissionObj[item.key] = item.open;
    item.child?.forEach((itemItem) => {
      permissionObj[itemItem.key] = itemItem.open;
    });
  });

  const newNavList: INavItem[] = [];

  NavList.forEach((item) => {
    // 一级模块都不开放
    if (!permissionObj[item.key]) return;
    const newNavItem: INavItem = {
      ...item,
      child: [],
    };

    // 开始遍历二级模块
    item.child?.forEach((itemItem) => {
      // 没有三级模块 就看二级
      if (!itemItem.child) {
        // 自身开放
        if (permissionObj[itemItem.key]) {
          const { child, ...newItemItem } = itemItem;
          newNavItem.child?.push(newItemItem);
        }
        return;
      }

      // 有三级模块 不看二级自身 先查看三级有多少个开放
      const itemItemChild = itemItem.child.filter((itemItemItem) => permissionObj[itemItemItem.key]);
      // 没有三级模块开放 二级也不开放
      if (itemItemChild.length <= 0) return;
      // 有三级模块开放 二级也开放
      newNavItem.child?.push({
        ...itemItem,
        child: itemItemChild,
      });
    });

    const { child: newNavItemChild, ...newNavNoChildItem } = newNavItem;
    newNavList.push(newNavItemChild && newNavItemChild.length > 0 ? newNavItem : newNavNoChildItem);
  });

  return newNavList;
};

function useNavFilter() {
  const [init, setInit] = useState(false);
  const [navList, setNavList] = useState<INavItem[]>([]);

  /**
   * @name 初始化NavList
   */
  const initList = usePersistFn((permissionList: IRolePermissionItem[], experienceFunctions: string[]) => {
    let result: INavItem[] = [];

    // STEP: 根据权限配置过滤NavList
    result = filterPermissionNavList(permissionList);

    // STEP: 根据体验功能配置过滤NavList
    result = filterExperienceNavList(result, experienceFunctions);

    // STEP: 保存值
    setNavList(result);
    setInit(true);
  });

  return { init, navList, initList };
}

export { NavList, useNavFilter, findNavIdx };
