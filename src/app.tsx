import { runApp, IAppConfig } from 'ice';
import PageLoading from '@/components/PageLoading';
import FrameworkLayout from '@/layouts/FrameworkLayout';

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
    getApps: async () => {
      const apps = [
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
        // {
        //   path: '/message_push/mass',
        //   title: '群发推送',
        //   sandbox: true,
        //   umd: true,
        //   url: ['http://127.0.0.1:3335/js/index.js', 'http://127.0.0.1:3335/css/index.css'],
        //   // rootId: 'root',
        //   // hashType: true,
        // },
        {
          path: '/seller',
          title: '商家平台',
          sandbox: true,
          umd: true,
          // React app demo: https://github.com/alibaba-fusion/materials/tree/master/scaffolds/ice-stark-child
          url: [
            'https://iceworks.oss-cn-hangzhou.aliyuncs.com/icestark/child-seller-react/index.js',
            'https://iceworks.oss-cn-hangzhou.aliyuncs.com/icestark/child-seller-react/index.css',
          ],
        },
        {
          path: '/waiter',
          title: '小二平台',
          sandbox: true,
          umd: true,
          url: [
            // Vue app demo: https://github.com/ice-lab/vue-materials/tree/master/scaffolds/icestark-child-app
            'https://iceworks.oss-cn-hangzhou.aliyuncs.com/icestark/child-waiter-vue/app.js',
            'https://iceworks.oss-cn-hangzhou.aliyuncs.com/icestark/child-waiter-vue/app.css',
          ],
        },
        {
          path: '/angular',
          title: 'Angular',
          sandbox: true,
          // Angular app demo: https://github.com/ice-lab/icestark-child-apps/tree/master/child-common-angular
          entry: 'https://iceworks.oss-cn-hangzhou.aliyuncs.com/icestark/child-common-angular/index.html',
        },
      ];
      return apps;
    },
    appRouter: {
      LoadingComponent: PageLoading,
    },
  },
};

runApp(appConfig);
