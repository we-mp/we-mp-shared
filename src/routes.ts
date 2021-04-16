import { renderNotFound, isInIcestark } from '@ice/stark-app';
import Home from '@/pages/Home';
import NotFound from '@/components/NotFound';
import PlanDetail from './pages/PlanDetail';
import BasicLayout from './layouts/BasicLayout';
import PlanCreate from './pages/PlanCreate';
import Plan from './subtree/shared/src/pages/Plan';

const routerConfig = [
  {
    path: '/',
    component: BasicLayout,
    children: [
      {
        path: '/',
        exact: true,
        component: Home,
      },
      {
        path: '/plan',
        component: BasicLayout,
        children: [
          {
            path: '/create',
            component: PlanCreate,
          },
          {
            path: '/detail/:id',
            component: PlanDetail,
          },
          {
            path: '/',
            component: Plan,
          },
        ],
      },
      {
        // 微应用独立运行 404 路由渲染 NotFound 组件
        component: isInIcestark() ? () => renderNotFound() : NotFound,
      },
    ],
  },
];

export default routerConfig;
