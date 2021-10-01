import { Balloon, Box, Button, form, Icon } from '@cool/cool-ui';
import React, { PropsWithChildren, useState } from 'react';
import { Axis, MainAxisAlignment } from '../../../const';

const { Input } = form;

export default ({
  name,
  visible,
  onClose,
  onSubmit,
  title,
  onChange,
  onClick,
  children,
}: PropsWithChildren<{
  name: string;
  visible: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title: string;
  onChange: (name: string) => void;
  onClick: () => void;
}>) => {
  const [state, setState] = useState(name);

  return (
    <span className="editable">
      {children}
      <Balloon
        triggerType="click"
        trigger={
          <span className={`editable-icon ${visible ? 'active' : ''}`} onClick={onClick}>
            <Icon type="edit-pen" size={12} />
          </span>
        }
        align="br"
        closable={false}
        visible={visible}
        title={title}
        onClose={onClose}
        style={{ width: '380px' }}
      >
        <Input
          style={{ width: '100%' }}
          value={state}
          onChange={(val) => {
            setState(val);
            onChange(val);
          }}
        />

        <Box
          direction={Axis.horizontal}
          justify={MainAxisAlignment.end}
          style={{ minWidth: '200px' }}
          padding={[20, 0, 0, 0]}
        >
          <Button size="small" style={{ marginRight: '8px' }} onClick={onClose}>
            取消
          </Button>
          <Button size="small" type="primary" onClick={onSubmit}>
            确定
          </Button>
        </Box>
      </Balloon>
    </span>
  );
};
