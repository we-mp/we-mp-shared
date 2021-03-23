import { usePersistFn } from 'ahooks';
import { event } from '@ice/stark-data';
import React, { useEffect } from 'react';
import { useComponentApi } from 'cool-hooks';

// Comps
import BasicLayout from '../BasicLayout';
import UserLayout from '../UserLayout';
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';

export default function FrameworkLayout(props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) {
  const { pathname, children, appLeave, appEnter } = props;
  const Layout = pathname === '/login' ? UserLayout : BasicLayout;
  const [loginApi, loginApiPlaceholder] = useComponentApi(LoginPopup, {});

  const handleUnauthorized = usePersistFn(() => {
    loginApi.show({
      onSuccess: () => {
        // STEP: 暂时直接刷新页面
        location.reload();
      },
    });
  });

  useEffect(() => {
    //  console.log('== app leave ==');
    if (appLeave.path === '/angular' && window.webpackJsonp) {
      // remove webpackJsonp added by Angular app
      // @ts-ignore 忽略可选
      delete window.webpackJsonp;
    }
  }, [appLeave]);

  useEffect(() => {
    // console.log('== app enter ==', appEnter);
  }, [appEnter]);

  useEffect(() => {
    event.on('unauthorized', handleUnauthorized);
    return () => {
      event.off('unauthorized', handleUnauthorized);
    };
  }, [handleUnauthorized]);

  return (
    <Layout pathname={pathname}>
      {children}
      {loginApiPlaceholder}
    </Layout>
  );
}
