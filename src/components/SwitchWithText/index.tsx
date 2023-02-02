import { SwitchProps } from '@alifd/next/types/switch';
import { Divider, form } from '@cool/cool-ui';
import React from 'react';

const { Switch } = form;

function SwitchWithText({
  suffix,
  ...props
}: SwitchProps & {
  suffix?: string;
}) {
  return (
    <div
      style={{
        fontSize: '12px',
        fontWeight: 'normal',
        color: '#9ca0a9',
        // borderLeft: '1px solid #e8e7eb',
      }}
      className="flex flex-y-center ml2n "
    >
      <Divider
        direction="ver"
        style={{
          marginRight: 16,
          marginLeft: 0,
        }}
      />
      <Switch size="small" {...props} />
      <span className="ml1n">
        {props.checked ? '已开启' : '已关闭'}
        {suffix}
      </span>
    </div>
  );
}

export default SwitchWithText;
