/* eslint-disable @typescript-eslint/indent */
import React from 'react';
import { runApp } from 'ice';
import type { CompatibleAppConfig } from '@ice/stark/lib/AppRoute';

// Comps
import PageLoading from '@/components/PageLoading';
import FrameworkLayout from './layouts/FrameworkLayout';
import UiConfigProvider from './subtree/shared/src/layouts/UiConfigProvider';

const IS_DEV = process.env.NODE_ENV === 'development';
const APP_VERSION = process.env.ASSER_VERSION || '20210823001';
const APP_BASE_URL =
  process.env.CDN_ENV === 'development' ? 'https://dev-static.cpshelp.cn' : 'https://mp-static.cpshelp.cn';
const APP_CONFIG_BASE: CompatibleAppConfig = {
  sandbox: true,
  loadScriptMode: 'import',
};

function getAppUrl(name: string, localPort: number): CompatibleAppConfig {
  return IS_DEV
    ? {
        entry: `http://localhost:${localPort}`,
      }
    : {
        url: [
          `${APP_BASE_URL}/${name}/js/index.js?ver=${APP_VERSION}`,
          `${APP_BASE_URL}/${name}/css/index.css?ver=${APP_VERSION}`,
        ],
      };
}

const apps: CompatibleAppConfig[] = [
  // 数据中心
  {
    title: '数据总览',
    activePath: '/data/overview',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_data_overview', 3061),
  },

  // 系统管理
  {
    title: '公众号列表',
    activePath: '/official_account/list',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_official_account_list', 3212),
  },
  {
    title: '分销管理',
    activePath: '/union',
    ...getAppUrl('we-mp-union', 3080),
  },
  {
    title: '成员管理',
    activePath: '/child_account/list',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_child_account_list', 3053),
  },

  // 粉丝运营
  {
    title: '粉丝列表',
    activePath: '/fans/list',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_fans_list', 3042),
  },
  {
    title: '标签列表',
    activePath: '/tags/list',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_tags_list', 3041),
  },
  {
    title: '粉丝消息',
    activePath: '/fans/message',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_fans_message', 3043),
  },
  {
    title: '渠道二维码',
    activePath: '/qrcode/channel',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_channel_qrcode', 3071),
  },

  // 消息推送
  {
    title: '智能推送',
    activePath: '/message_push/push',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp', 3031),
  },
  {
    title: '群发推送',
    activePath: '/message_push/mass',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_mass_push', 3032),
  },
  {
    title: '订阅推送',
    activePath: '/message_push/subscribe',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_subscribe_push', 3033),
  },
  {
    title: '模板推送',
    activePath: '/message_push/template',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_template_push', 3034),
  },
  {
    title: '对话能力',
    activePath: '/message_push/dialog',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_shopping_guide', 3035),
  },

  // 公众号设置
  {
    title: '关键词回复',
    activePath: '/reply/keyword',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_keyword', 3011),
  },
  {
    title: '关注回复',
    activePath: '/reply/subscribe',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_subscribe', 3012),
  },
  {
    title: '默认回复',
    activePath: '/reply/default',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_reply_default', 3013),
  },
  {
    title: '配置自定义菜单',
    activePath: '/menu/setting',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_menu', 3021),
  },

  // 应用中心
  {
    title: '应用市场',
    activePath: '/application/list',
    loadScriptMode: 'script',
    ...getAppUrl('we_mp_app', 3081),
  },
];

runApp({
  app: {
    rootId: 'icestark-container',
    addProvider: ({ children }) => {
      return <UiConfigProvider>{children}</UiConfigProvider>;
    },
  },
  router: {
    type: 'browser',
  },
  icestark: {
    Layout: FrameworkLayout,
    getApps: () => apps.map((item) => ({ ...APP_CONFIG_BASE, ...item })),
    appRouter: {
      LoadingComponent: PageLoading,
    },
  },
});
