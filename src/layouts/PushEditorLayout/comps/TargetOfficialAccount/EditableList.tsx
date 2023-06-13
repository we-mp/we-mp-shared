import React from 'react';
import { Balloon, Icon } from '@cool/cool-ui';

import styles from './EditableList.module.scss';
import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';

type IItem = IGetPushPlanAccruedNumInfo['officialAccountList'][0];

const Item = ({ item, onClick, onRemove }: { item: IItem; onClick: () => void; onRemove: () => void }) => {
  return (
    <li className={`${styles.TargetItem} ${styles.TargetItemWithValue}`} onClick={onClick}>
      <i
        className={styles.TargetItemLogo}
        style={{
          backgroundImage: `url(${item.headImg})`,
        }}
      />
      <Icon
        type="semi-select"
        className={styles.TargetItemDelete}
        title="取消选择"
        onClick={(e) => {
          onRemove();
          e.stopPropagation();
        }}
      />
      {item.num !== undefined && (
        <p className={styles.TargetItemText}>
          {String(
            // accruedNumInfo.officialAccountList.find((accruedItem) => accruedItem.id === item.id)?.num ?? 0,
            item.num,
          ).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
          人
        </p>
      )}
    </li>
  );
};

const BtnAdd = ({ onClick }: { onClick: () => void }) => {
  return (
    <li className={styles.TargetItem} onClick={onClick}>
      <i className={styles.TargetItemLogo}>
        <Icon type="add" size={16} className={styles.TargetItemIconPlus} />
      </i>
      <p className={styles.TargetItemText} style={{ opacity: 0.5, fontWeight: 'normal' }}>
        添加
      </p>
    </li>
  );
};

export default ({
  list,
  onBtnAddClick,
  onRemove,
}: {
  list: IItem[];
  onBtnAddClick: () => void;
  onRemove: (id: number) => void;
}) => {
  return (
    <>
      {list.map((item) => (
        <Balloon.Tooltip
          key={item.id}
          align="b"
          popupProps={{
            offset: [0, 0],
          }}
          className="next-tooltip-white"
          trigger={
            <Item
              item={item}
              onClick={onBtnAddClick}
              onRemove={() => {
                onRemove?.(item.id);
              }}
            />
          }
        >
          {item.nickname}
        </Balloon.Tooltip>
      ))}

      {list.length === 0 ? (
        <BtnAdd onClick={onBtnAddClick} />
      ) : (
        <div style={{ display: 'inline-block', width: '40px' }} />
      )}
    </>
  );
};
