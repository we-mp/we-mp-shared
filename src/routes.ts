import NotFound from '@/components/NotFound';
import Redirect from './pages/Redirect';

const routes = [
  {
    path: '/',
    redirect: '/data/overview',
  },
  {
    path: '/redirect',
    component: Redirect,
  },
  {
    component: NotFound,
  },
];

export const IGNORE_AUTH_PATHS = ['/qrcode/channel/share/:id'];
export default routes;
