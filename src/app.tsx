/* eslint-disable @iceworks/best-practices/no-http-url */
/* eslint-disable @typescript-eslint/indent */
import { runApp, IAppConfig } from 'ice';

// Comps
import TopLayout from './layouts/TopLayout';
import PageLoading from '@/components/PageLoading';

const isDev = process.env.NODE_ENV === 'development';
const isUseDevUrl = true;
const version = process.env.ASSER_VERSION || '20210823001';

const baseUrl =
  process.env.CDN_ENV === 'development' ? 'https://dev-static.isairdrop.top' : 'https://open-static.isairdrop.top';

const apps = [
  {
    path: '/data/overview',
    title: '数据总览',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3061/js/index.js', 'http://localhost:3061/css/index.css']
      : [
          `${baseUrl}/we_mp_data_overview/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_data_overview/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/union',
    title: '数据中心',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3080/js/index.js', 'http://localhost:3080/css/index.css']
      : [`${baseUrl}/we-mp-union/js/index.js?ver=${version}`, `${baseUrl}/we-mp-union/css/index.css?ver=${version}`],
  },
  {
    path: '/auth',
    title: '授权设置',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3080/js/index.js', 'http://localhost:3080/css/index.css']
      : [`${baseUrl}/we-mp-union/js/index.js?ver=${version}`, `${baseUrl}/we-mp-union/css/index.css?ver=${version}`],
  },
  {
    path: '/distribution/channel',
    title: '分销管理',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3111/js/index.js', 'http://localhost:3111/css/index.css']
      : [
          `${baseUrl}/we_mp_distribution_channel/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_distribution_channel/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/fans/list',
    title: '粉丝列表',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3042/js/index.js', 'http://localhost:3042/css/index.css']
      : [
          `${baseUrl}/we_mp_fans_list/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_fans_list/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/tags/list',
    title: '标签列表',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3041/js/index.js', 'http://localhost:3041/css/index.css']
      : [
          `${baseUrl}/we_mp_tags_list/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_tags_list/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/fans/message',
    title: '粉丝消息',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3043/js/index.js', 'http://localhost:3043/css/index.css']
      : [
          `${baseUrl}/we_mp_fans_message/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_fans_message/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/message_push/push',
    title: '智能推送',
    sandbox: true,
    umd: true,
    url: isDev
      ? [
          ...(isUseDevUrl
            ? ['http://localhost:3031/js/index.js', 'http://localhost:3031/css/index.css']
            : ['http://localhost:3031/js/index.js', 'http://localhost:3031/css/index.css']),
        ]
      : [`${baseUrl}/we_mp/js/index.js?ver=${version}`, `${baseUrl}/we_mp/css/index.css?ver=${version}`],
  },
  {
    path: '/message_push/mass',
    title: '群发推送',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3032/js/index.js', 'http://localhost:3032/css/index.css']
      : [
          `${baseUrl}/we_mp_mass_push/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_mass_push/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/message_push/subscribe',
    title: '订阅推送',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3033/js/index.js', 'http://localhost:3033/css/index.css']
      : [
          `${baseUrl}/we_mp_subscribe_push/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_subscribe_push/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/message_push/template',
    title: '模板推送',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3034/js/index.js', 'http://localhost:3034/css/index.css']
      : [
          `${baseUrl}/we_mp_template_push/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_template_push/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/message_push/dialog',
    title: '对话能力',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3035/js/index.js', 'http://localhost:3035/css/index.css']
      : [
          `${baseUrl}/we_mp_shopping_guide/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_shopping_guide/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/reply/keyword',
    title: '关键词回复',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3011/js/index.js', 'http://localhost:3011/css/index.css']
      : [
          `${baseUrl}/we_mp_keyword/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_keyword/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/reply/subscribe',
    title: '关注回复',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3012/js/index.js', 'http://localhost:3012/css/index.css']
      : [
          `${baseUrl}/we_mp_subscribe/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_subscribe/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/reply/default',
    title: '默认回复',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3013/js/index.js', 'http://localhost:3013/css/index.css']
      : [
          `${baseUrl}/we_mp_reply_default/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_reply_default/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/menu/setting',
    title: '配置自定义菜单',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3021/js/index.js', 'http://localhost:3021/css/index.css']
      : [`${baseUrl}/we_mp_menu/js/index.js?ver=${version}`, `${baseUrl}/we_mp_menu/css/index.css?ver=${version}`],
  },
  {
    path: '/official_account/list',
    title: '公众号列表',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3212/js/index.js', 'http://localhost:3212/css/index.css']
      : [
          `${baseUrl}/we_mp_official_account_list/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_official_account_list/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/application/list',
    title: '应用市场',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3081/js/index.js', 'http://localhost:3081/css/index.css']
      : [`${baseUrl}/we_mp_app/js/index.js?ver=${version}`, `${baseUrl}/we_mp_app/css/index.css?ver=${version}`],
  },
  {
    path: '/qrcode/channel',
    title: '渠道二维码',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3071/js/index.js', 'http://localhost:3071/css/index.css']
      : [
          `${baseUrl}/we_mp_channel_qrcode/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_channel_qrcode/css/index.css?ver=${version}`,
        ],
  },
  {
    path: '/child_account/list',
    title: '成员管理',
    sandbox: true,
    umd: true,
    url: isDev
      ? ['http://localhost:3053/js/index.js', 'http://localhost:3053/css/index.css']
      : [
          `${baseUrl}/we_mp_child_account_list/js/index.js?ver=${version}`,
          `${baseUrl}/we_mp_child_account_list/css/index.css?ver=${version}`,
        ],
  },
];

const appConfig: IAppConfig = {
  app: {
    rootId: 'icestark-container',
  },
  router: {
    type: 'browser',
  },
  icestark: {
    type: 'framework',
    Layout: TopLayout,
    getApps: async () => apps,
    appRouter: {
      LoadingComponent: PageLoading,
    },
  },
};

runApp(appConfig);
