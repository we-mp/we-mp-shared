import { Icon } from '@cool/cool-ui';
import React, { PropsWithChildren, CSSProperties } from 'react';
import PlanModel, { EPushPlanStatus } from '../../models/PushPlanNew';

import styles from './index.module.scss';

export default ({
  type,
  bordered,
  className,
  text,
  style,
  onClick,
}: PropsWithChildren<{
  type: EPushPlanStatus;
  bordered?: boolean;
  className?: string;
  style?: CSSProperties;
  text?: string;
  onClick?: () => void;
}>) => {
  const info = PlanModel.getStatusInfo(type);
  return (
    <div
      className={`${styles.TargetStatus} ${className}`}
      style={{
        color: info.iconColor,

        borderColor: bordered ? info.iconColor : '',
        ...style,
      }}
      onClick={onClick}
    >
      <i className={styles.Bg} style={{ background: info.iconColor }} />
      {info.icon && (
        <Icon
          type={info.icon}
          style={{
            color: info.iconColor,
          }}
          className={styles.Icon}
          size={12}
        />
      )}

      {text ?? info.label}
    </div>
  );
};
