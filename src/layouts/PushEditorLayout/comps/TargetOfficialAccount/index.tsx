import React from 'react';

// Comps
import BtnSelect from './BtnSelect';
import NormalList from './NormalList';
import EditableList from './EditableList';

import styles from './index.module.scss';
import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';

type IItem = IGetPushPlanAccruedNumInfo['officialAccountList'][0];

export default ({
  list,
  isPreview,
  onAdd,
  onRemove,
}: {
  list: IItem[];
  isPreview?: boolean;
  onAdd: () => void;
  onRemove: (id: number) => void;
}) => {
  return (
    <>
      <b className={styles.Title}>推送至：</b>
      <div className={styles.Target}>
        <div className={`${styles.TargetListWrapper} scroll-bar-none`}>
          <ul className={styles.TargetList}>
            {isPreview ? (
              <NormalList list={list} />
            ) : (
              <EditableList list={list} onBtnAddClick={onAdd} onRemove={onRemove} />
            )}
          </ul>
        </div>
        {!isPreview && list.length > 0 && <BtnSelect onClick={onAdd} />}
      </div>
    </>
  );
};
