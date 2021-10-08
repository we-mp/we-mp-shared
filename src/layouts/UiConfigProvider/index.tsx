import { CardProps, ConfigProvider, DialogProps, TableProps } from '@cool/cool-ui';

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
    cellProps: (rowIndex, colIndex, dataIndex) => {
      return dataIndex === 'colAction' ? { className: 'col-action' } : {};
    },
  },
  Dialog: {
    okProps: {
      className: 'big',
    },
    cancelProps: {
      className: 'big',

      // type: 'secondary',
    },
    footerActions: ['cancel', 'ok'],
  },
};
export default ({ children }: PropsWithChildren<{}>) => {
  return <ConfigProvider defaultPropsConfig={config}>{children}</ConfigProvider>;
};
