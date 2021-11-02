import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';
import { history } from 'ice';

// Libs
import useAppHistory from './hooks/useAppHistory';
import useAppNotification from './hooks/useAppNotification';
import useAppWorker from './hooks/useAppWorker';

import { findNavIdx, useNavFilter } from './navConfig';

// Comps
import Header from './components/Header';

import style from './index.module.scss';
import UserStore from '@/subtree/shared/src/store/User';
import useCheckAccessPage from './hooks/useCheckAccessPage';
import useIgnoreAuthPath from '@/subtree/shared/src/hooks/useIgnoreAuthPath';
import useAppReport from './hooks/useAppReport';
import OfficialAccountStore from '@/subtree/shared/src/store/OfficialAccount';
import { Dialog } from '@cool/cool-ui';
import { appHistory } from '@ice/stark-app';

const DefaultLayout = ({ children }: PropsWithChildren<any>) => {
  return <>{children}</>;
};

export default function BasicLayout({
  children,
  pathname,
  hasInit,
}: {
  children: React.ReactNode;
  pathname: string;
  hasInit: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(-1);
  const { init, navList, initList } = useNavFilter();
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();
  const { checkPass, checkAccessPage } = useCheckAccessPage();
  const userState = UserStore.useState();

  const PageLayout = useMemo(() => {
    return activeIdx !== -1 && navList[activeIdx].layout ? navList[activeIdx].layout! : DefaultLayout;
  }, [activeIdx, navList]);

  useAppHistory();
  useAppNotification();
  useAppWorker();
  useAppReport();

  useEffect(() => {
    setActiveIdx(findNavIdx(pathname, navList));
  }, [navList, pathname]);

  useEffect(() => {
    if (!userState.userInfo.id) return;
    const permissionList = userState.permissionInfo.list;
    const { experienceFunctions } = userState.userInfo;

    initList(permissionList, experienceFunctions);
  }, [initList, userState.permissionInfo.list, userState.userInfo]);

  // 拦截不可访问的路由
  useEffect(() => {
    if (!init) return;
    checkAccessPage(window.location.pathname, navList);
  }, [checkAccessPage, init, navList]);

  const [dialogVisible, setDialogVisible] = useState(false);
  const officialAccountState = OfficialAccountStore.useState();

  // 引导接入公众号
  useEffect(() => {
    if (!history) return;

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

  return (init && checkPass) || isInIgnoreAuthPath ? (
    <div className={style.BasicLayout}>
      <Header activeIdx={activeIdx} navList={navList} />
      <PageLayout nav={navList[activeIdx]} navList={activeIdx > -1 ? navList[activeIdx].child : []} pathname={pathname}>
        {children}
      </PageLayout>
    </div>
  ) : null;
}
