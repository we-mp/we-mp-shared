import { IRedPlanItem } from '@/models/Red';
import React from 'react';
import styles from './index.module.scss';
import dayjs from 'dayjs';

export default ({ info, className }: { info: IRedPlanItem; className?: string }) => {
  return (
    <div className={`${styles.Container} ${className}`}>
      <div className={styles.Header}>
        <div className={styles.Title}>{info.name}</div>
      </div>

      <div className={styles.Desc}>红包个数: {info.redList.length}</div>
      <div className={styles.Desc}>更新时间: {dayjs(info.update_time).format('YYYY-MM-DD HH:mm:ss')}</div>

      <ul className={styles.DataList}>
        <li className={styles.DataItem}>
          <b className={styles.DataItemNum}>{info.visitorNum}</b>
          <p className={styles.DataItemName}>访问人数</p>
        </li>
        <li className={styles.DataItem}>
          <b className={styles.DataItemNum}>{info.subscribeNum}</b>
          <p className={styles.DataItemName}>订阅人数</p>
        </li>
        <li className={styles.DataItem}>
          <b className={styles.DataItemNum}>{info.currentSubscribeNum}</b>
          <p className={styles.DataItemName}>当前订阅人数</p>
        </li>
      </ul>
    </div>
  );
};
