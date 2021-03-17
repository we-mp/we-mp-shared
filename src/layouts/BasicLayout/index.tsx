import { event } from '@ice/stark-data';
import { appHistory } from '@ice/stark-app';
import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';

import Header from './components/Header';

import style from './index.module.scss';
import { findNavIdx, NavList } from './navConfig';

declare global {
  interface Window {
    webpackJsonp: any[];
  }
}

function onAppHistoryRequestChange({
  method,
  path,
  jumpOutside,
}: {
  method: 'push';
  path: string;
  jumpOutside: boolean;
}) {
  appHistory[method](path);
}

export default function BasicLayout({ children, pathname }: { children: React.ReactNode; pathname: string }) {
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

  useEffect(() => {
    event.on('appHistory', onAppHistoryRequestChange);
    return () => {
      event.off('appHistory', onAppHistoryRequestChange);
    };
  }, []);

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
    </div>
  );
}
