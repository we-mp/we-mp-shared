import { Balloon, Card, Icon } from '@cool/cool-ui';
import React, { PropsWithChildren } from 'react';

import styles from './index.module.scss';

export default ({
  title,
  num,
  subNum,
  desc,
  unit,
  tip,
  iconColor,
}: PropsWithChildren<{
  title?: string;
  num?: string | number;
  subNum?: string | number;
  desc?: string;
  unit?: string;
  iconColor?: string;
  tip?: string;
}>) => {
  return (
    <Card className={styles.DataItem} free>
      <header className={styles.Header}>
        <i className={styles.Icon} style={{ color: iconColor, backgroundColor: `${iconColor}20` }} />
        <b className={styles.Title}>{title}</b>
        {tip && (
          <Balloon.Tooltip
            align="t"
            className="next-tooltip-black"
            trigger={
              <Icon
                type="prompt"
                size={12}
                style={{
                  margin: '0 0 0 4px',
                  opacity: 0.5,
                }}
              />
            }
          >
            {tip}
          </Balloon.Tooltip>
        )}
      </header>
      <div className={styles.Container}>
        <b className={styles.Num}>{num}</b>
        <span className={styles.Unit}>{unit}</span>
        {subNum && <span className={styles.SubNum}>/ {subNum}</span>}
      </div>
      <footer className={styles.Footer}>{desc && <p className={styles.Desc}>{desc}</p>}</footer>
    </Card>
  );
};
