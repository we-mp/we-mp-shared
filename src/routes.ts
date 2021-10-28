import { RouteItemProps } from '.ice/router/types/base';
import NotFound from '@/components/NotFound';
import Redirect from './pages/Redirect';

const routes: RouteItemProps[] = [
  {
    path: '/',
    children: [
      {
        path: '/redirect',
        component: Redirect,
      },
      {
        path: '/',
        redirect: '/data/overview',
      },
    ],
  },
  {
    component: NotFound,
  },
];

export const IGNORE_AUTH_PATHS = ['/qrcode/channel/share/:id', '/application/list/permission', '/redirect'];
export default routes;
