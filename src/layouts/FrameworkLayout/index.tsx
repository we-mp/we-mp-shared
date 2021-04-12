import { usePersistFn } from 'ahooks';
import { event } from '@ice/stark-data';
import React, { useEffect } from 'react';
import { useComponentApi, useMount } from 'cool-hooks';

import tokenHelper from '@/libs/token';

// Comps
import BasicLayout from '../BasicLayout';
import UserLayout from '../UserLayout';
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';
import services from '@/services';
import UserStore from '@/subtree/shared/src/store/UserStore';

export default function FrameworkLayout(props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) {
  const { pathname, children, appLeave, appEnter } = props;
  const Layout = pathname === '/login' ? UserLayout : BasicLayout;
  const [loginApi, loginApiPlaceholder] = useComponentApi(LoginPopup, {});
  const userStoreDispatcher = UserStore.useDispatcher();
  /**
   * @name 未授权处理
   */
  const handleUnauthorized = usePersistFn(() => {
    // STEP: 清除本地token
    tokenHelper.clearToken();

    // STEP: 显示登录
    loginApi.show({
      onSuccess: () => {
        // STEP: 暂时直接刷新页面
        location.reload();
      },
    });
  });

  const handleSyncOfficialAccountsLinkMiniProgram = usePersistFn(() => {
    services.miniProgram.syncAll();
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

  /**
   * 监听未授权
   */
  useEffect(() => {
    event.on('unauthorized', handleUnauthorized);
    return () => {
      event.off('unauthorized', handleUnauthorized);
    };
  }, [handleUnauthorized]);

  useMount(() => {
    // STEP: 初始化token
    tokenHelper.initToken().then(() => {
      // STEP: 同步所有小程序
      handleSyncOfficialAccountsLinkMiniProgram();
      // STEP: 初始化用户信息
      userStoreDispatcher.initUserInfo();
    });
  });

  return (
    <Layout pathname={pathname}>
      {children}
      {loginApiPlaceholder}
    </Layout>
  );
}
