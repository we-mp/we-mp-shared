import React from 'react';

import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';

import styles from './index.module.scss';

export default ({
  accruedNumInfo,
  isEditing,
  isLoading,
}: {
  accruedNumInfo: IGetPushPlanAccruedNumInfo;
  isEditing: boolean;
  isLoading?: boolean;
}) => {
  return (
    <div className={styles.Data}>
      {isEditing && (
        <article className={styles.DataItem}>
          <b className={styles.DataItemNum}>
            {isLoading ? (
              <span style={{ display: 'inline-block', transform: 'scale(0.8)' }}>获取中</span>
            ) : (
              String(accruedNumInfo.total).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')
            )}
          </b>
          <span className={styles.DataItemName}>预估推送人数</span>
        </article>
      )}
    </div>
  );
};
