/* eslint-disable @typescript-eslint/indent */
import { runApp, IAppConfig } from 'ice';
import PageLoading from '@/components/PageLoading';
import FrameworkLayout from '@/layouts/FrameworkLayout';

const isDev = process.env.NODE_ENV === 'development';

const apps = isDev
  ? [
      {
        path: '/message_push/push',
        title: '智能推送',
        sandbox: true,
        umd: true,
        url: ['http://192.168.31.83:3333/js/index.js', 'http://192.168.31.83:3333/css/index.css'],
      },
      {
        path: '/reply/keyword',
        title: '关键词回复',
        sandbox: true,
        umd: true,
        url: ['http://192.168.31.6:3333/js/index.js', 'http://192.168.31.6:3333/css/index.css'],
      },
      {
        path: '/reply/subscribe',
        title: '关注回复',
        sandbox: true,
        umd: true,
        url: ['http://192.168.31.6:3334/js/index.js', 'http://192.168.31.6:3334/css/index.css'],
      },
      {
        path: '/menu',
        title: '自定义菜单',
        sandbox: true,
        umd: true,
        url: ['http://192.168.31.83:3334/js/index.js', 'http://192.168.31.83:3334/css/index.css'],
      },
    ]
  : [];

const appConfig: IAppConfig = {
  app: {
    rootId: 'icestark-container',
  },
  router: {
    type: 'browser',
  },
  icestark: {
    type: 'framework',
    Layout: FrameworkLayout,
    getApps: async () => apps,
    appRouter: {
      LoadingComponent: PageLoading,
    },
  },
};

runApp(appConfig);
