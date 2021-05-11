import { Icon } from '@cool/cool-ui';
import React, { ReactNode } from 'react';

import styles from './index.module.scss';

export default ({
  right,
  title,
  back,
  onBack,
}: {
  title?: string | ReactNode;
  right?: ReactNode;
  back?: boolean;
  onBack?: () => void;
}) => {
  return (
    <header className={styles.Header}>
      <div className={styles.Container}>
        <div className="flex flex-y-center">
          {back && (
            <div className={styles.BtnBack} onClick={onBack}>
              <Icon
                type="arrow-left"
                size={12}
                style={{
                  opacity: 0.8,
                }}
              />
            </div>
          )}
          <h2 className={styles.Title}>{title}</h2>
        </div>

        <div className={styles.right}>{right}</div>
      </div>
    </header>
  );
};
