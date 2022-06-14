import { CardProps, ConfigProvider, DialogProps, Icon, TableProps } from '@cool/cool-ui';

import React, { PropsWithChildren } from 'react';

const config: {
  Dialog: DialogProps;
  Table: TableProps;
  Card: CardProps;
} = {
  Card: {
    showTitleBullet: false,
    showHeadDivider: false,
  },
  Table: {
    hasBorder: false,
    sortIcons: {
      desc: <Icon style={{ top: '-3px', left: 0, fontSize: '16px' }} type={'descending'} />,
      asc: <Icon style={{ top: '-3px', left: 0, fontSize: '16px' }} type={'ascending'} />,
    },
    cellProps: (rowIndex, colIndex, dataIndex) => {
      return dataIndex === 'colAction' ? { className: 'col-action' } : {};
    },
  },
  Dialog: {
    footerActions: ['cancel', 'ok'],
    cancelProps: {
      type: 'secondary',
    },
    animation: { in: 'zoomIn', out: 'zoomOut' },
  },
};
export default ({ children }: PropsWithChildren<{}>) => {
  return <ConfigProvider defaultPropsConfig={config}>{children}</ConfigProvider>;
};
