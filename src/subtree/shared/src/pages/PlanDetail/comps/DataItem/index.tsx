import React, { PropsWithChildren } from 'react';

import styles from './index.module.scss';

export default ({
  title,
  num,
  subNum,
  desc,
  unit,
  iconColor,
}: PropsWithChildren<{
  title?: string;
  num?: string | number;
  subNum?: string | number;
  desc?: string;
  unit?: string;
  iconColor?: string;
}>) => {
  return (
    <article className={styles.DataItem}>
      <header className={styles.Header}>
        <i className={styles.Icon} style={{ color: iconColor, backgroundColor: `${iconColor}20` }} />
        <b className={styles.Title}>{title}</b>
      </header>
      <div className={styles.Container}>
        <b className={styles.Num}>{num}</b>
        <span className={styles.Unit}>{unit}</span>
        {subNum && <span className={styles.SubNum}>/ {subNum}</span>}
      </div>
      <footer className={styles.Footer}>{desc && <p className={styles.Desc}>{desc}</p>}</footer>
    </article>
  );
};
