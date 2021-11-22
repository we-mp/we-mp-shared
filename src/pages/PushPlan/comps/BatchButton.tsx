import { Balloon, Button, Menu } from '@cool/cool-ui';
import React from 'react';

function PushPlanBatchButton({
  onRestart,
  onPause,
  onDelete,
}: {
  onRestart?: () => void;
  onPause?: () => void;
  onDelete?: () => void;
}) {
  return (
    <Balloon
      triggerType="hover"
      closable={false}
      align="bl"
      offset={[21, -4]}
      trigger={<Button className="next-button-primary-text">批量操作...</Button>}
      popupStyle={{
        padding: 0,
      }}
    >
      <Menu style={{ border: 'none', padding: '4px 0' }}>
        <Menu.Item onClick={onRestart}>开启</Menu.Item>
        <Menu.Item onClick={onPause}>暂停</Menu.Item>
        <Menu.Item style={{ color: '#ff3000' }} onClick={onDelete}>
          删除
        </Menu.Item>
      </Menu>
    </Balloon>
  );
}

export default PushPlanBatchButton;
