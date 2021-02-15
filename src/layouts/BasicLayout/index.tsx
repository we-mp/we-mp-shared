import React from 'react';
import PageNav from './components/PageNav';
import Header from './components/Header';

declare global {
  interface Window {
    webpackJsonp: any[];
  }
}

export default function BasicLayout({ children, pathname }: { children: React.ReactNode; pathname: string }) {
  // const { children, pathname } = props;

  return (
    <div>
      <Header pathname={pathname} />
      {children}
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
