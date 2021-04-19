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

export default routes;
