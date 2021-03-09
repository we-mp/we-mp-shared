import { Balloon, Box, Button, Icon } from '@alifd/next';
import { BalloonProps } from '@alifd/next/types/balloon';
import React, { PropsWithChildren, ReactNode, useState } from 'react';

interface IPopconfirmProps {
  okText?: string;
  cancelText?: string;
  title?: string;
  icon?: ReactNode;
  align?: BalloonProps['align'];
  onConfirm?: () => void;
  onCancel?: () => void;
}

function Popconfirm(props: PropsWithChildren<IPopconfirmProps>) {
  const { okText = 'Yes', cancelText = 'No', title = 'Are you sure to delete this?' } = props;
  const [visible, setVisible] = useState(false);

  return (
    <Balloon
      trigger={props.children}
      align={props.align}
      triggerType="click"
      visible={visible}
      closable={false}
      needAdjust
      onVisibleChange={(isVisible) => {
        setVisible(isVisible);
      }}
    >
      <Box direction="row" style={{ paddingBottom: '10px' }}>
        {props.icon ?? <Icon type="help" size="small" />}
        <div style={{ fontSize: '14px', color: 'rgba(0,0,0,0.85)', lineHeight: 1.5, paddingLeft: '4px' }}>{title}</div>
      </Box>

      <Box direction="row" justify="flex-end">
        <Button
          type="normal"
          size="small"
          onClick={() => {
            props.onCancel && props.onCancel();
            setVisible(false);
          }}
        >
          {cancelText}
        </Button>
        <Button
          type="primary"
          size="small"
          style={{ marginLeft: '10px' }}
          onClick={() => {
            props.onConfirm && props.onConfirm();
            setVisible(false);
          }}
        >
          {okText}
        </Button>
      </Box>
    </Balloon>
  );
}

export default Popconfirm;
