import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';

// Libs
import useAppHistory from './hooks/useAppHistory';
import useAppNotification from './hooks/useAppNotification';

import { findNavIdx, NavList } from './navConfig';

// Comps
import Header from './components/Header';

import style from './index.module.scss';
import UserStore from '@/subtree/shared/src/store/User';

const DefaultLayout = ({ children }: PropsWithChildren<any>) => {
  return <>{children}</>;
};

export default function BasicLayout({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  const [activeIdx, setActiveIdx] = useState(-1);
  const PageLayout = useMemo(() => {
    return activeIdx !== -1 && NavList[activeIdx].layout ? NavList[activeIdx].layout! : DefaultLayout;
  }, [activeIdx]);
  useAppHistory();
  useAppNotification();

  useEffect(() => {
    setActiveIdx(findNavIdx(pathname, NavList));
  }, [pathname]);

  const userState = UserStore.useState();

  const subscribePushNavItemVisible = useMemo(
    () => userState.userInfo.experienceFunctions.indexOf('subscribePush') > -1,
    [userState.userInfo.experienceFunctions],
  );

  const ExperienceNavList = useMemo(
    () =>
      NavList.map((item) => {
        if (item.name !== '消息推送') return item;
        return {
          ...item,
          child: subscribePushNavItemVisible
            ? item.child
            : item.child?.filter((itemItem) => itemItem.name !== '订阅推送'),
        };
      }),
    [subscribePushNavItemVisible],
  );

  return (
    <div className={style.BasicLayout}>
      <Header activeIdx={activeIdx} />
      <PageLayout
        nav={ExperienceNavList[activeIdx]}
        navList={activeIdx > -1 ? ExperienceNavList[activeIdx].child : []}
        pathname={pathname}
      >
        {children}
      </PageLayout>
    </div>
  );
}
