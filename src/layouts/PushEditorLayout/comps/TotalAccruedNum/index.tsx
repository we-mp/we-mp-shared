import React from 'react';
import { Balloon, Icon } from '@cool/cool-ui';

import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';

import styles from './index.module.scss';

export default ({
  accruedNum,
  isLoading,
  tip,
}: {
  accruedNum: IGetPushPlanAccruedNumInfo['total'];
  isLoading?: boolean;
  tip?: string;
}) => {
  return (
    <div className={styles.Data}>
      <article className={styles.DataItem}>
        <b className={styles.DataItemNum}>
          {isLoading ? (
            <span style={{ display: 'inline-block', transform: 'scale(0.8)' }}>获取中</span>
          ) : (
            String(accruedNum).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')
          )}
        </b>
        <span className={styles.DataItemName}>
          预估推送人数
          {tip && (
            <Balloon.Tooltip
              align="t"
              className="next-tooltip-black"
              trigger={
                <Icon
                  type="prompt"
                  size={12}
                  style={{
                    opacity: 0.6,
                    marginLeft: '4px',
                  }}
                />
              }
            >
              {tip}
            </Balloon.Tooltip>
          )}
        </span>
      </article>
    </div>
  );
};
