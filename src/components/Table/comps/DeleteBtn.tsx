import { Balloon, Box, Button, Message } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';
import { Axis, MainAxisAlignment } from '../../../const';

export default ({
  visible,
  desc,
  onClose,
  onSubmit,
  onClick,
}: PropsWithChildren<{
  visible: boolean;
  desc: string;
  onClose: () => void;
  onSubmit: () => void;
  onClick: () => void;
}>) => {
  return (
    <Balloon
      triggerType="click"
      trigger={
        <Button type="secondary" className={`${visible ? 'active' : ''}`} onClick={onClick} text>
          删除
        </Button>
      }
      align="bl"
      offset={[0, -12]}
      closable={false}
      visible={visible}
      onClose={onClose}
    >
      <Message title="请确认是否删除" type="warning" shape="addon" style={{ padding: 0 }}>
        {desc}
      </Message>

      <Box
        direction={Axis.horizontal}
        justify={MainAxisAlignment.end}
        style={{ minWidth: '200px' }}
        padding={[20, 0, 0, 0]}
      >
        <Button size="small" style={{ marginRight: '8px' }} onClick={onClose}>
          取消
        </Button>
        <Button size="small" warning onClick={onSubmit}>
          删除
        </Button>
      </Box>
    </Balloon>
  );
};
