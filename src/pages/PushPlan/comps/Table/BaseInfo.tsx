import dayjs from 'dayjs';
import React from 'react';
import { Link } from 'ice';
import { Icon } from '@cool/cool-ui';

import PushPlanModel, { EPushPlanStatus, IPushPlanItem } from '@/subtree/shared/src/models/PushPlanNew';

const StatusIcon = ({ status }: { status: EPushPlanStatus }) => {
  const iconInfo = PushPlanModel.getStatusInfo(status);

  return (
    <Icon
      size={12}
      type={iconInfo.icon}
      style={{
        marginRight: '4px',
        color: iconInfo.iconColor,
      }}
      title={iconInfo.label}
    />
  );
};

const PushPlanTableBaseInfo = ({ item }: { item: IPushPlanItem }) => {
  return (
    <div>
      <Link to={`/plan/detail/${item.id}`}>
        <StatusIcon status={item.status} />
        <b>{item.name}</b>
      </Link>
      <span
        style={{
          opacity: 0.5,
          display: 'block',
          fontSize: 12,
          marginTop: '4px',
        }}
      >
        {dayjs(item.createTime).format('YYYY-MM-DD HH:mm')}
      </span>
    </div>
  );
};

export default PushPlanTableBaseInfo;
