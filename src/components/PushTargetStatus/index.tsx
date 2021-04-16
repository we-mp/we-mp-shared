import PlanModel, { IPushPlanItemStatus } from '@/subtree/shared/src/models/PushPlan';
import { Icon } from '@cool/cool-ui';
import React, { PropsWithChildren, CSSProperties } from 'react';

import styles from './index.module.scss';

export default ({
  type,
  bordered,
  className,
  text,
  style,
  onClick,
}: PropsWithChildren<{
  type: IPushPlanItemStatus;
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
  text?: string;
  onClick?: () => void;
}>) => {
  const info = PlanModel.getTargetStatusInfo(type);
  return (
    <div
      className={`${styles.TargetStatus} ${className}`}
      style={{
        color: info.color,
        background: info.backgroundColor,
        borderColor: bordered ? info.color : '',
        ...style,
      }}
      onClick={onClick}
    >
      {info.icon && (
        <Icon
          type={info.icon}
          style={{
            color: info.color,
          }}
          className={styles.Icon}
          size={12}
        />
      )}
      {text ?? info.text}
    </div>
  );
};
