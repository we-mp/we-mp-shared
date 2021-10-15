import PushPlanModel, { IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';
import { Icon } from '@cool/cool-ui';
import React, { useMemo } from 'react';
import TableText from '@/subtree/shared/src/components/Table/Text';

const PushPlanTableType = ({ pushSchedule }: { pushSchedule: IPushPlanItem['pushSchedule'] }) => {
  const info = useMemo(() => PushPlanModel.getPlanTypeInfo(pushSchedule), [pushSchedule]); // 其实没有任何效果

  const icon = useMemo(() => {
    let result = '';

    switch (pushSchedule.type) {
      case 'event':
        result = 'set';
        break;
      case 'manual':
        result = 'account';
        break;
      default:
        result = 'timing';
        break;
    }
    return result;
  }, [pushSchedule.type]);

  return (
    <div className="flex">
      <Icon
        type={icon}
        size={12}
        style={{
          marginTop: '1px',
          opacity: 0.8,
        }}
      />
      <div
        style={{
          marginLeft: '4px',
        }}
      >
        <TableText opacity={0.8}>
          <b style={{ fontWeight: 500 }}>{info.name}</b>
        </TableText>
        <div
          style={{
            marginTop: '4px',
          }}
        />
        <TableText opacity={0.5} fontSize={12}>
          {info.text}
        </TableText>
      </div>
    </div>
  );
};

export default PushPlanTableType;
