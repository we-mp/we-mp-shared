/* eslint-disable @typescript-eslint/indent */
import { Box, Breadcrumb, Message, MessageProps, Tab, TabProps } from '@cool/cool-ui';
import React, { CSSProperties, PropsWithChildren, ReactElement } from 'react';

import styles from './index.module.scss';

interface IHeaderProps {
  title?: string | ReactElement;
  desc?: string | ReactElement;
  right?: string | ReactElement;
  breadcrumbList?: Array<{
    link?: string;
    name: string;
  }>;
  headerStyle?: CSSProperties;
  headerContainerStyle?: CSSProperties;
  headerContainerClassName?: string;
}

const Header = ({
  right,
  desc,
  title,
  breadcrumbList,
  headerStyle,
  headerContainerStyle,
  headerContainerClassName,
}: IHeaderProps) => {
  return (
    <header className={styles.Header} style={headerStyle}>
      <div className={headerContainerClassName} style={headerContainerStyle}>
        {breadcrumbList && (
          <Breadcrumb className={styles.Breadcrumb}>
            {breadcrumbList.map((item) => (
              <Breadcrumb.Item key={item.name} link={item.link}>
                {item.name}
              </Breadcrumb.Item>
            ))}
          </Breadcrumb>
        )}

        <Box direction="row" align="center" justify="space-between" padding={[0, 24]} wrap>
          <div className={styles.MainLeft} />
          <div className={styles.MainCenter}>
            <b className={styles.Title}>{title}</b>
            {desc && <div className={styles.CenterDesc}>{desc}</div>}
          </div>
          <div className={styles.HeaderMainRight}>{right}</div>
        </Box>
      </div>
    </header>
  );
};

const PageLayout = ({
  children,
  tabProps,
  tabHide = false,
  messageProps,
  style,
  ...headerProps
}: PropsWithChildren<
  {
    tabProps?: TabProps;
    tabHide?: boolean;
    messageProps?: MessageProps;
    style?: CSSProperties;
  } & IHeaderProps
>) => {
  return (
    <div className={styles.PageLayout} style={style}>
      <Message visible={false} closeable type="warning" {...messageProps} />
      <Header {...headerProps} />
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

PageLayout.Header = Header;
export default PageLayout;
