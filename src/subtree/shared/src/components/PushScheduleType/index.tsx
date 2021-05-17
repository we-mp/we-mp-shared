/* eslint-disable @typescript-eslint/indent */
import React, { useMemo } from 'react';
import { Tag } from '@cool/cool-ui';
import { TagProps } from '@alifd/next/types/tag';
import PlanModel, { IPushPlanPushScheduleType } from '@/subtree/shared/src/models/PushPlan';

function PushScheduleType({
  scheduleType,
  visible = true,
  ...props
}: TagProps & {
  scheduleType: IPushPlanPushScheduleType;
  visible?: boolean;
}) {
  const info = useMemo(() => PlanModel.getPushScheduleTypeInfo(scheduleType), [scheduleType]);
  return visible ? (
    <Tag
      type="normal"
      size="small"
      color="turquoise"
      {...props}
      style={{
        backgroundColor: 'rgba(1, 193, 178, 0.1)',
        ...(props.size === 'medium'
          ? {
              lineHeight: '26px',
            }
          : {}),
        ...props.style,
      }}
    >
      <span
        style={{
          display: 'inline-block',
          fontWeight: 500,
          fontSize: '12px',
          margin: '0 -4px',
        }}
      >
        {info.text}
      </span>
    </Tag>
  ) : null;
}

export default PushScheduleType;
