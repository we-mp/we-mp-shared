import { Dialog } from '@cool/cool-ui';
import { event } from '@ice/stark-data';
import { appHistory } from '@ice/stark';
import React, { useEffect, useState } from 'react';
import { useComponentApi, useMount, usePersistFn, useUpdateEffect } from 'cool-hooks';

import services from '@/services';
import tokenHelper from '@/libs/token';

// Comps
import UserLayout from '../UserLayout';
import BasicLayout from '../BasicLayout';
import UserStore from '@/subtree/shared/src/store/User';
import LoginPopup from '@/subtree/shared/src/components/LoginPopup';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';

export default function FrameworkLayout(props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) {
  const { pathname, children, appLeave, appEnter } = props;
  const [hasInit, setHasInit] = useState(false);
  const Layout = pathname === '/login' ? UserLayout : BasicLayout;
  const [loginApi, loginApiPlaceholder] = useComponentApi(LoginPopup, {});
  const userStoreDispatcher = UserStore.useDispatcher();
  const userState = UserStore.useState();
  const officialAccountDispatcher = officialAccountStore.useDispatcher();
  const officialAccountState = officialAccountStore.useState();
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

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

  /**
   * 刷新公众号列表
   */
  const handleUpdateOfficialList = usePersistFn(() => {
    officialAccountDispatcher.initData();
  });

  const handleSyncOfficialAccountsLinkMiniProgram = usePersistFn(() => {
    services.miniProgram.syncAll();
  });

  const initData = usePersistFn(async () => {
    // STEP: 初始化token
    await tokenHelper.initToken();

    if (isInIgnoreAuthPath) {
      //
    } else {
      // STEP: 加载所有数据
      await Promise.all([
        // STEP: 同步所有小程序
        handleSyncOfficialAccountsLinkMiniProgram(),
        // STEP: 初始化用户信息
        userStoreDispatcher.initUserInfo(),
        // STEP: 初始化公众号信息
        officialAccountDispatcher.initData(),
      ]);
    }

    setHasInit(true);
  });

  useEffect(() => {
    console.log(
      hasInit,
      pathname.indexOf('/official_account/list') === 0,
      officialAccountState.list,
      !userState.userInfo.id,
    );
    if (!hasInit || pathname.indexOf('/official_account/list') === 0 || !userState.userInfo.id) return;

    console.log(officialAccountState.list.length, '没有接入的公众号吗？');
    if (!officialAccountState.list.length) {
      Dialog.alert({
        title: '无已接入公众号',
        content: '赶紧去接入吧~',
        okProps: {
          children: '去接入',
        },
        onOk: () => {
          appHistory.replace('/official_account/list');
        },
        closeMode: [],
      });
    }
  }, [pathname, hasInit, officialAccountState.list, userState.userInfo.id]);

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

  /**
   *  监听公众号刷新
   */
  useEffect(() => {
    event.on('updateOfficialList', handleUpdateOfficialList);
    return () => {
      event.off('updateOfficialList', handleUpdateOfficialList);
    };
  }, [handleUpdateOfficialList]);

  useUpdateEffect(() => {
    if (isInIgnoreAuthPath) return;
    initData();
  }, [isInIgnoreAuthPath]);

  useMount(() => {
    initData();
  });

  useEffect(() => {
    console.log('FrameWorkMount');
    return () => {
      console.log('FrameWorkUnmount');
    };
  }, []);

  return (
    <Layout pathname={pathname}>
      {children}
      {loginApiPlaceholder}
    </Layout>
  );
}
