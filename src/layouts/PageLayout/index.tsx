import { Breadcrumb, Message, MessageProps, Tab, TabProps } from '@cool/cool-ui';
import React, { PropsWithChildren, ReactElement } from 'react';

import styles from './index.module.scss';

export default ({
  right,
  desc,
  title,
  children,
  tabProps,
  breadcrumbList,
  tabHide = false,
  messageProps,
}: PropsWithChildren<{
  title?: string | ReactElement;
  desc?: string | ReactElement;
  right?: string | ReactElement;
  breadcrumbList?: Array<{
    link?: string;
    name: string;
  }>;
  tabProps?: TabProps;
  tabHide?: boolean;
  messageProps?: MessageProps;
}>) => {
  return (
    <div className={styles.PageLayout}>
      <Message visible={false} closeable type="warning" {...messageProps} />
      <header className={styles.Header}>
        {breadcrumbList && (
          <Breadcrumb className={styles.Breadcrumb}>
            {breadcrumbList.map((item) => (
              <Breadcrumb.Item key={item.name} link={item.link}>
                {item.name}
              </Breadcrumb.Item>
            ))}
          </Breadcrumb>
        )}

        <div className={styles.Main}>
          <div className={styles.MainLeft} />
          <div className={styles.MainCenter}>
            <b className={styles.Title}>{title}</b>
            <div className={styles.CenterDesc}>{desc}</div>
          </div>
          <div className={styles.HeaderMainRight}>{right}</div>
        </div>
      </header>
      {tabHide ? (
        children
      ) : (
        <Tab
          className={`next-tabs-pretty next-tabs-theme2 ${styles.Tab}`}
          navClassName={styles.TabNav}
          contentClassName={styles.TabContent}
          animation={false}
          {...tabProps}
        >
          {children}
        </Tab>
      )}
    </div>
  );
};
