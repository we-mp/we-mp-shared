import TargetModel, { IPushTargetType } from '@/models/Target';
import React, { PropsWithChildren } from 'react';

import styles from './index.module.scss';

export default ({
  type,
  className,
  suffix,
}: PropsWithChildren<{ type: IPushTargetType; className?: string; suffix?: string }>) => {
  const info = TargetModel.getTargetTypeInfo(type, suffix);
  return (
    <div className={className}>
      <i className={styles.Dots} style={{ backgroundColor: info.color }} />
      {info.text}
    </div>
  );
};
