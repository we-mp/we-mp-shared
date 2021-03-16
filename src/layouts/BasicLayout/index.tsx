import React, { PropsWithChildren, useEffect, useMemo, useState, ComponentType } from 'react';
import Header from './components/Header';
// import PageLayout from '../PageLayout';

import style from './index.module.scss';
import { findNavIdx, NavList } from './navConfig';

declare global {
  interface Window {
    webpackJsonp: any[];
  }
}

export default function BasicLayout({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  // const { children, pathname } = props;

  const [activeIdx, setActiveIdx] = useState(-1);
  const PageLayout = useMemo(() => {
    return activeIdx !== -1 && NavList[activeIdx].layout
      ? NavList[activeIdx].layout!
      : (props: PropsWithChildren<{}>) => props.children;
  }, [activeIdx]);

  useEffect(() => {
    const parentIdx = findNavIdx(pathname, NavList);

    setActiveIdx(parentIdx);
  }, [pathname]);

  return (
    <div className={style.BasicLayout}>
      <Header activeIdx={activeIdx} />
      {
        <PageLayout
          nav={NavList[activeIdx]}
          navList={activeIdx > -1 ? NavList[activeIdx].child : []}
          pathname={pathname}
        >
          {children}
        </PageLayout>
      }

      {/* <PageLayout pathname={pathname}>{children}</PageLayout> */}
    </div>
    // <Shell
    //   type="brand"
    //   style={{
    //     minHeight: '100vh',
    //   }}
    // >
    //   <Shell.Navigation>
    //     <PageNav pathname={pathname} />
    //   </Shell.Navigation>

    //   <Shell.Content>{children}</Shell.Content>
    // </Shell>
  );
}
