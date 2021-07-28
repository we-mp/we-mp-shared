import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';

// Libs
import useAppHistory from './hooks/useAppHistory';
import useAppNotification from './hooks/useAppNotification';
import useAppWorker from './hooks/useAppWorker';

import { findNavIdx, NavList, useNavFilter } from './navConfig';

// Comps
import Header from './components/Header';

import style from './index.module.scss';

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
  useAppWorker();

  const { navList } = useNavFilter();

  useEffect(() => {
    setActiveIdx(findNavIdx(pathname, NavList));
  }, [pathname]);

  return (
    <div className={style.BasicLayout}>
      <Header activeIdx={activeIdx} />
      <PageLayout nav={navList[activeIdx]} navList={activeIdx > -1 ? navList[activeIdx].child : []} pathname={pathname}>
        {children}
      </PageLayout>
    </div>
  );
}
