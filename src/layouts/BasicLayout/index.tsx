import React from 'react';
import Header from './components/Header';
import PageLayout from '../PageLayout';

import style from './index.module.scss';

declare global {
  interface Window {
    webpackJsonp: any[];
  }
}

export default function BasicLayout({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  // const { children, pathname } = props;

  return (
    <div className={style.BasicLayout}>
      <Header pathname={pathname} />
      <PageLayout pathname={pathname}>{children}</PageLayout>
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
