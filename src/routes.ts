import NotFound from '@/components/NotFound';
import Redirect from './pages/Redirect';

const routes = [
  {
    path: '/redirect',
    component: Redirect,
  },
  {
    path: '/',
    redirect: '/data/overview',
  },
  {
    component: NotFound,
  },
];

export const IGNORE_AUTH_PATHS = ['/qrcode/channel/share/:id'];
export default routes;
