import { Balloon, Icon } from '@cool/cool-ui';
import { useComponentApi } from 'cool-hooks';
import React, { PropsWithChildren } from 'react';

import { IGetPushPlanAccruedNumInfo } from '@/subtree/shared/src/models/PushPlan';
import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

// Comps
import OfficialAccountSelector from '@/subtree/shared/src/components/OfficialAccountSelector';

import styles from './index.module.scss';

function BtnAdd({
  onClick,
}: PropsWithChildren<{
  onClick: () => void;
}>) {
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
}

function BtnSelect({
  onClick,
}: PropsWithChildren<{
  onClick: () => void;
}>) {
  return (
    <li className={`${styles.TargetItem} ${styles.TargetSelectBtn}`} onClick={onClick}>
      <i className={styles.TargetItemLogo}>
        <Icon type="-right-triangle-copy" size={13} className={styles.TargetItemIconPlus} />
      </i>
    </li>
  );
}

function EditableList({
  targetOfficialAccountState,
  accruedNumInfo,
  onBtnAddClick,
  onRemove,
}: {
  targetOfficialAccountState: IOfficeAccountItem[];
  accruedNumInfo: IGetPushPlanAccruedNumInfo;
  onBtnAddClick: () => void;
  onRemove: (id: number) => void;
}) {
  return (
    <>
      {targetOfficialAccountState.map((item) => (
        <Balloon.Tooltip
          key={item.id}
          align="b"
          popupProps={{
            offset: [0, 0],
          }}
          className="next-tooltip-white"
          trigger={
            <li key={item.id} className={`${styles.TargetItem} ${styles.TargetItemWithValue}`} onClick={onBtnAddClick}>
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
                  onRemove?.(item.id);
                  e.stopPropagation();
                }}
              />
              <p className={styles.TargetItemText}>
                {String(
                  accruedNumInfo.officialAccountList.find((accruedItem) => accruedItem.id === item.id)?.num ?? 0,
                ).replace(new RegExp('(\\d)(?=(\\d{3})+$)', 'ig'), '$1,')}
                人
              </p>
            </li>
          }
        >
          {item.nickname}
        </Balloon.Tooltip>
      ))}

      {targetOfficialAccountState.length === 0 ? (
        <BtnAdd onClick={onBtnAddClick} />
      ) : (
        <div style={{ display: 'inline-block', width: '40px' }} />
      )}
    </>
  );
}

function NormalList({ targetOfficialAccountState }: { targetOfficialAccountState: IOfficeAccountItem[] }) {
  return (
    <>
      {targetOfficialAccountState.map((item) => (
        <li className={`${styles.TargetItem} ${styles.TargetItemWithValue}`} key={item.id}>
          <i
            className={styles.TargetItemLogo}
            style={{
              backgroundImage: `url(${item.headImg})`,
            }}
          />
          <p className={styles.TargetItemText}>{item.nickname}</p>
        </li>
      ))}
    </>
  );
}

export default ({
  isEditing,
  accruedNumInfo,
  targetOfficialAccountIds,
  targetOfficialAccountState,
  setOfficialAccountIds,
}: {
  isEditing: boolean;
  targetOfficialAccountState: IOfficeAccountItem[];
  accruedNumInfo: IGetPushPlanAccruedNumInfo;
  targetOfficialAccountIds: number[];
  setOfficialAccountIds: (ids: number[]) => void;
}) => {
  const [officialAccountSelectorApi, officialAccountSelectorPlaceholder] = useComponentApi(OfficialAccountSelector, {});

  function handleBtnAddClick() {
    officialAccountSelectorApi.show({
      title: '选择要推送的公众号',
      initialChoseIds: targetOfficialAccountIds,
      disableLinkChildChoose: false,
      onSubmit: (choseIds) => {
        setOfficialAccountIds(choseIds);
        officialAccountSelectorApi.hide();
      },
      onCancel: () => {
        officialAccountSelectorApi.hide();
      },
    });
  }

  return (
    <>
      <div className={styles.Target}>
        <div className={`${styles.TargetListWrapper} scroll-bar-none`}>
          <ul className={styles.TargetList}>
            {isEditing ? (
              <EditableList
                accruedNumInfo={accruedNumInfo}
                targetOfficialAccountState={targetOfficialAccountState}
                onBtnAddClick={handleBtnAddClick}
                onRemove={(id) => {
                  setOfficialAccountIds(targetOfficialAccountIds.filter((item) => item !== id));
                }}
              />
            ) : (
              <NormalList targetOfficialAccountState={targetOfficialAccountState} />
            )}
          </ul>
        </div>
        {isEditing && targetOfficialAccountState.length > 0 && <BtnSelect onClick={handleBtnAddClick} />}
      </div>
      {officialAccountSelectorPlaceholder}
    </>
  );
};
