import { Dialog } from '@cool/cool-ui';
import { appHistory } from '@ice/stark';
import React, { useEffect, useState } from 'react';

// Comps
import BasicLayout from '../BasicLayout';
import UserStore from '@/subtree/shared/src/store/User';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';
import useData from './hooks/useData';
import { useCool } from '@/hooks/useCool';
import { history } from 'ice';

export default function FrameworkLayout({
  pathname,
  children,
  appLeave,
}: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
}) {
  const userState = UserStore.useState();
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();
  const { hasInit, initData } = useData();
  const [dialogVisible, setDialogVisible] = useState(false);
  const officialAccountState = officialAccountStore.useState();

  useEffect(() => {
    const currentPathname = pathname !== '' ? pathname : history.location.pathname;

    if (
      !hasInit ||
      !userState.userInfo.id ||
      officialAccountState.list.length ||
      currentPathname.indexOf('/official_account/list') === 0
    ) {
      return;
    }

    if (dialogVisible) return;

    Dialog.alert({
      title: '无已接入公众号',
      content: '赶紧去接入吧~',
      okProps: {
        children: '去接入',
      },
      onOk: () => {
        appHistory.replace('/official_account/list');
        setDialogVisible(false);
      },
      closeMode: [],
    });
    setDialogVisible(true);
  }, [dialogVisible, hasInit, officialAccountState.list, pathname, userState.userInfo.id]);

  useEffect(() => {
    //  console.log('== app leave ==');
    if (appLeave.path === '/angular' && window.webpackJsonp) {
      // remove webpackJsonp added by Angular app
      // @ts-ignore 忽略可选
      delete window.webpackJsonp;
    }
  }, [appLeave]);

  useCool();

  useEffect(() => {
    initData({ isInIgnoreAuthPath });
  }, [initData, isInIgnoreAuthPath]);

  return <BasicLayout pathname={pathname}>{children}</BasicLayout>;
}
