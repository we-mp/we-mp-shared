import { Button, Icon } from '@cool/cool-ui';
import React from 'react';

import styles from './index.module.scss';

export default ({
  isReachLeft,
  isReachRight,
  onScrollBack,
  onScrollNext,
}: {
  isReachLeft: boolean;
  isReachRight: boolean;
  onScrollBack: () => void;
  onScrollNext: () => void;
}) => {
  return (
    <div className={styles.TabNavController}>
      <div className={styles.TabNavControllerPlaceholder} />
      <Button
        disabled={isReachLeft}
        style={{ border: 'none', background: 'transparent' }}
        className={styles.TabNavControllerBtn}
        iconSize={14}
        onClick={onScrollBack}
      >
        <Icon type="arrow-left" />
      </Button>
      <Button
        disabled={isReachRight}
        style={{ border: 'none', background: 'transparent' }}
        className={styles.TabNavControllerBtn}
        iconSize={14}
        onClick={onScrollNext}
      >
        <Icon type="arrow-right" />
      </Button>
    </div>
  );
};
