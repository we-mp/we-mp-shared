import NotFound from '@/components/NotFound';

const routes = [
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
