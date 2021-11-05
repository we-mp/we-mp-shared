import { IRedPlanItem } from '@/models/Red';
import React from 'react';
import styles from './index.module.scss';
import dayjs from 'dayjs';
import { Balloon, Button, Menu } from '@cool/cool-ui';

export default ({
  info,
  className,
  isPreview = true,
  onPause,
  onRestart,
  onDelete,
  onEdit,
  onUrlCopy,
}: {
  info: IRedPlanItem;
  className?: string;
  isPreview?: boolean;
  onPause?: () => void;
  onDelete?: () => void;
  onRestart?: () => void;
  onEdit?: () => void;
  onUrlCopy?: () => void;
}) => {
  return (
    <div className={`${styles.Container} ${className}`}>
      <div className={styles.Content}>
        <div className={styles.Header}>
          <div className={styles.Title}>{info.name}</div>
          <Balloon
            closable={false}
            trigger={
              <div className={styles.BtnMore} style={{ display: isPreview ? 'none' : 'block' }}>
                更多
              </div>
            }
            className="next-pop-menu"
          >
            <Menu triggerType="hover" mode="popup">
              {info.state === 0 && <Menu.Item onClick={onRestart}>开启</Menu.Item>}
              {info.state === 1 && <Menu.Item onClick={onPause}>暂停</Menu.Item>}
              <Menu.Item onClick={onDelete}>删除</Menu.Item>
            </Menu>
          </Balloon>
        </div>

        <div className={styles.Desc}>
          <span className={styles.Key}>红包个数:</span>
          <span className={styles.Value}>{info.redList.length}</span>
        </div>
        <div className={styles.Desc}>
          <span className={styles.Key}>更新时间:</span>
          <span className={styles.Value}>{dayjs(info.update_time).format('YYYY-MM-DD HH:mm:ss')}</span>
        </div>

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

        <div className={styles.Footer} style={{ display: isPreview ? 'none' : 'flex' }}>
          <Button style={{ width: 60, marginRight: 16 }} onClick={onEdit}>
            编辑
          </Button>
          <Button style={{ width: 120 }} onClick={onUrlCopy}>
            复制链接
          </Button>
        </div>
      </div>
    </div>
  );
};
